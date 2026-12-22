import type { CheckoutApiResponse } from '../shared/types.ts';

const POLAR_API_BASE = 'https://api.polar.sh';

// In-memory anti-replay fallback for local dev (checkout_id -> report_hash)
const usedCheckoutsMemory = new Map<string, string>();

export function isPolarConfigured(): boolean {
  const token = process.env.POLAR_ACCESS_TOKEN?.trim();
  return Boolean(token && token !== 'polar_oat_xxx' && token.length > 10);
}

/**
 * Checks/records checkout_id -> report_hash anti-replay binding.
 * Uses Firestore REST API via GCP Metadata Server token when deployed on Cloud Run with GCP_PROJECT_ID,
 * and falls back cleanly to an in-memory Map in local dev.
 */
async function getGcpAccessToken(): Promise<string | null> {
  const projectId = process.env.GCP_PROJECT_ID?.trim();
  if (!projectId || projectId === 'your_gcp_project_id') return null;

  try {
    const res = await fetch(
      'http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token',
      {
        headers: { 'Metadata-Flavor': 'Google' },
        signal: AbortSignal.timeout(1200),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as { access_token?: string };
    return data.access_token ?? null;
  } catch {
    return null;
  }
}

export async function claimCheckoutForReport(
  checkoutId: string,
  reportHash: string
): Promise<{ allowed: boolean; reason?: string }> {
  const projectId = process.env.GCP_PROJECT_ID?.trim();
  const gcpToken = await getGcpAccessToken();

  if (projectId && gcpToken) {
    const safeDocId = encodeURIComponent(checkoutId);
    const docUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      projectId
    )}/databases/(default)/documents/polar_checkouts/${safeDocId}`;

    // Check existing record
    const existingRes = await fetch(docUrl, {
      headers: { Authorization: `Bearer ${gcpToken}` },
    });

    if (existingRes.ok) {
      const doc = (await existingRes.json()) as {
        fields?: { report_hash?: { stringValue?: string } };
      };
      const boundHash = doc.fields?.report_hash?.stringValue;
      if (boundHash && boundHash !== reportHash) {
        return {
          allowed: false,
          reason: 'This payment receipt was already redeemed for a different contract report.',
        };
      }
      return { allowed: true };
    }

    // Create anti-replay record
    await fetch(
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
        projectId
      )}/databases/(default)/documents/polar_checkouts?documentId=${safeDocId}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${gcpToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fields: {
            report_hash: { stringValue: reportHash },
            claimed_at: { timestampValue: new Date().toISOString() },
          },
        }),
      }
    );

    return { allowed: true };
  }

  // Local dev / preview in-memory fallback
  const existingHash = usedCheckoutsMemory.get(checkoutId);
  if (existingHash && existingHash !== reportHash) {
    return {
      allowed: false,
      reason: 'This payment receipt was already redeemed for a different contract report.',
    };
  }
  usedCheckoutsMemory.set(checkoutId, reportHash);
  return { allowed: true };
}

export async function createPolarCheckoutSession(params: {
  productType: 'single' | 'pack3';
  reportHash: string;
  embedOrigin: string;
}): Promise<CheckoutApiResponse> {
  if (!isPolarConfigured()) {
    return {
      dev_mode: true,
      message:
        'Polar checkout credentials are not configured in this preview environment. Use the license key code TESTUNLOCK below to test instant report unlocking.',
    };
  }

  const productId =
    params.productType === 'pack3'
      ? process.env.POLAR_PRODUCT_ID_PACK3?.trim()
      : process.env.POLAR_PRODUCT_ID_SINGLE?.trim();

  const isPlaceholderProduct =
    !productId || productId === 'prod_single_9usd' || productId === 'prod_pack3_19usd';

  if (isPlaceholderProduct) {
    if (process.env.NODE_ENV !== 'production') {
      const envName =
        params.productType === 'pack3' ? 'POLAR_PRODUCT_ID_PACK3' : 'POLAR_PRODUCT_ID_SINGLE';
      return {
        dev_mode: true,
        message: `${envName} is not configured yet in Settings > Secrets. Add your Polar Product ID for live checkout, or enter TESTUNLOCK below to test instant report unlocking.`,
      };
    }
    throw new Error(`Missing Polar product ID for plan "${params.productType}".`);
  }

  const body: Record<string, unknown> = {
    products: [productId],
    embed_origin: params.embedOrigin,
    success_url: `${params.embedOrigin}/?checkout_id={CHECKOUT_ID}`,
  };

  if (params.productType === 'single') {
    body.metadata = { report_hash: params.reportHash };
  }

  const res = await fetch(`${POLAR_API_BASE}/v1/checkouts/`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.POLAR_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Polar checkout creation failed (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as {
    id?: string;
    url?: string;
    client_secret?: string;
  };

  if (data.url && !data.url.startsWith('https://')) {
    throw new Error('Unexpected checkout URL returned by Polar.');
  }

  return {
    checkout_id: data.id,
    checkout_url: data.url,
    client_secret: data.client_secret,
  };
}

export async function verifyPolarCheckoutForReport(
  checkoutId: string,
  reportHash: string
): Promise<void> {
  if (!isPolarConfigured()) {
    throw new Error('Polar API credentials are not configured on this server.');
  }

  const res = await fetch(
    `${POLAR_API_BASE}/v1/checkouts/${encodeURIComponent(checkoutId)}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.POLAR_ACCESS_TOKEN}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error('Unable to verify Polar checkout receipt. Please confirm your checkout ID.');
  }

  const checkout = (await res.json()) as {
    status?: string;
    metadata?: Record<string, unknown>;
  };

  if (checkout.status !== 'succeeded') {
    throw new Error(`Checkout status is "${checkout.status ?? 'unknown'}", not succeeded.`);
  }

  const checkoutHash = checkout.metadata?.report_hash;
  if (typeof checkoutHash !== 'string' || checkoutHash !== reportHash) {
    throw new Error('Checkout receipt does not match this contract report.');
  }

  const claim = await claimCheckoutForReport(checkoutId, reportHash);
  if (!claim.allowed) {
    throw new Error(claim.reason ?? 'Checkout receipt replay blocked.');
  }
}

export async function activatePolarLicenseKey(
  licenseKey: string,
  reportHash: string
): Promise<void> {
  if (!isPolarConfigured()) {
    throw new Error('License key verification is temporarily unavailable.');
  }

  const res = await fetch(`${POLAR_API_BASE}/v1/customer-portal/license-keys/activate`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.POLAR_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      key: licenseKey.trim(),
      label: reportHash,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.warn(`[ClauseGuard] Polar license activation failed (${res.status}): ${errText.slice(0, 200)}`);
    throw new Error('This license key is invalid or has no remaining scan credits.');
  }
}
