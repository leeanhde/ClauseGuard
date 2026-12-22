import crypto from 'node:crypto';

/**
 * Verifies Polar.sh Standard Webhooks HMAC-SHA256 signatures:
 * Headers: webhook-id, webhook-timestamp, webhook-signature ("v1,<base64>")
 * Secret format: "polar_whs_..." or "whsec_..." (or raw string)
 */
export function verifyPolarWebhookSignature(params: {
  rawBody: string | Buffer;
  webhookId: string | undefined;
  webhookTimestamp: string | undefined;
  webhookSignature: string | undefined;
  secret: string | undefined;
  nowSeconds?: number;
}): { valid: boolean; reason?: string } {
  const { rawBody, webhookId, webhookTimestamp, webhookSignature, secret } = params;

  if (!secret || secret === 'polar_whs_xxx') {
    return { valid: false, reason: 'POLAR_WEBHOOK_SECRET is not configured.' };
  }
  if (!webhookId || !webhookTimestamp || !webhookSignature) {
    return { valid: false, reason: 'Missing required Polar webhook signature headers.' };
  }

  const tsNum = Number(webhookTimestamp);
  if (!Number.isFinite(tsNum)) {
    return { valid: false, reason: 'Invalid webhook-timestamp header.' };
  }

  const nowSec = params.nowSeconds ?? Math.floor(Date.now() / 1000);
  // Reject replayed webhook deliveries older than 5 minutes
  if (Math.abs(nowSec - tsNum) > 300) {
    return { valid: false, reason: 'Webhook timestamp outside 5-minute tolerance window.' };
  }

  const bodyString = Buffer.isBuffer(rawBody) ? rawBody.toString('utf8') : rawBody;
  const signedContent = `${webhookId}.${webhookTimestamp}.${bodyString}`;

  // Support both Polar standard base64 secret prefix (whsec_ / polar_whs_) and plain UTF-8 secrets
  const keyCandidates: Buffer[] = [Buffer.from(secret, 'utf8')];
  if (secret.startsWith('whsec_')) {
    keyCandidates.unshift(Buffer.from(secret.slice('whsec_'.length), 'base64'));
  } else if (secret.startsWith('polar_whs_')) {
    keyCandidates.push(Buffer.from(secret.slice('polar_whs_'.length), 'base64'));
  }

  const signatures = webhookSignature
    .split(/\s+/)
    .map((part) => part.trim())
    .filter((part) => part.startsWith('v1,'))
    .map((part) => part.slice(3));

  if (signatures.length === 0) {
    return { valid: false, reason: 'No v1 webhook signature found.' };
  }

  for (const keyBuf of keyCandidates) {
    const expected = crypto.createHmac('sha256', keyBuf).update(signedContent, 'utf8').digest();
    for (const sigB64 of signatures) {
      const provided = Buffer.from(sigB64, 'base64');
      if (provided.length === expected.length && crypto.timingSafeEqual(provided, expected)) {
        return { valid: true };
      }
    }
  }

  return { valid: false, reason: 'Webhook signature verification failed.' };
}
