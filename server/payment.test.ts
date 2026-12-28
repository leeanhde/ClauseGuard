/**
 * A5: end-to-end tests of /api/checkout and /api/unlock against a mocked Polar API.
 * Covers: successful payment, failed payment, cancelled/abandoned checkout, re-use of a receipt,
 * the hidden $19 pack and the disabled license-key path.
 */
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import type { Finding } from '../shared/types.ts';

process.env.REPORT_SECRET_KEY = crypto.randomBytes(32).toString('hex');
process.env.POLAR_ACCESS_TOKEN = 'polar_oat_test_token_for_mock_only';
process.env.POLAR_PRODUCT_ID_SINGLE = 'prod_test_single_5usd';
delete process.env.GCP_PROJECT_ID;
delete process.env.ENABLE_LICENSE_KEYS;

const { createApiApp } = await import('./index.ts');
const { encryptFindings } = await import('./crypto.ts');

type PolarCheckout = { id: string; status: string; metadata: Record<string, string> };
const polarCheckouts = new Map<string, PolarCheckout>();
const polarRequests: Array<{ url: string; method: string; body?: any }> = [];

const realFetch = globalThis.fetch;
globalThis.fetch = (async (input: any, init?: any) => {
  const url = typeof input === 'string' ? input : input.url;
  if (!url.startsWith('https://api.polar.sh')) return realFetch(input, init);
  const method = init?.method ?? 'GET';
  const body = init?.body ? JSON.parse(init.body) : undefined;
  polarRequests.push({ url, method, body });

  if (method === 'POST' && url.endsWith('/v1/checkouts/')) {
    const id = `chk_${crypto.randomBytes(4).toString('hex')}`;
    polarCheckouts.set(id, { id, status: 'open', metadata: body.metadata ?? {} });
    return new Response(JSON.stringify({ id, url: `https://polar.sh/checkout/${id}`, client_secret: 'cs' }), { status: 201 });
  }
  const m = url.match(/\/v1\/checkouts\/([^/]+)$/);
  if (method === 'GET' && m) {
    const c = polarCheckouts.get(decodeURIComponent(m[1]));
    return c ? new Response(JSON.stringify(c), { status: 200 }) : new Response('{}', { status: 404 });
  }
  return new Response('{"detail":"unexpected"}', { status: 500 });
}) as typeof fetch;

let server: Server;
let base = '';
before(async () => {
  server = createApiApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
after(() => {
  server.close();
  globalThis.fetch = realFetch;
});

function report(label: string) {
  const findings: Finding[] = [
    {
      risk_id: 'net_60_90_terms',
      finding_type: 'toxic_clause',
      category: 'Payment & Cash Flow',
      severity: 'HIGH',
      clause_title: label,
      section_reference: '2.1',
      exact_quote: 'within ninety (90) days',
      why_it_hurts: 'w',
      suggested_redline: 'r',
      negotiation_email: 'e',
    },
  ];
  return { findings, ...encryptFindings(findings) };
}

async function post(path: string, body: unknown) {
  const res = await realFetch(`${base}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { status: res.status, data: (await res.json()) as any };
}

async function startCheckout(reportHash: string) {
  const r = await post('/api/checkout', { product_type: 'single', report_hash: reportHash });
  assert.equal(r.status, 200, JSON.stringify(r.data));
  return r.data.checkout_id as string;
}

test('checkout creates a single-contract Polar checkout bound to the report hash', async () => {
  const rep = report('create');
  const id = await startCheckout(rep.report_hash);
  const req = polarRequests.find((r) => r.method === 'POST' && r.body?.metadata?.report_hash === rep.report_hash);
  assert.ok(id && req);
  assert.deepEqual(req!.body.products, ['prod_test_single_5usd']);
});

test('successful payment unlocks the full report', async () => {
  const rep = report('success');
  const id = await startCheckout(rep.report_hash);
  polarCheckouts.get(id)!.status = 'succeeded';
  const r = await post('/api/unlock', { encrypted_report: rep.encrypted_report, report_hash: rep.report_hash, polar_checkout_id: id });
  assert.equal(r.status, 200);
  assert.equal(r.data.method, 'polar_checkout');
  assert.deepEqual(r.data.findings, rep.findings);
});

test('failed payment does not unlock and explains why', async () => {
  const rep = report('failed');
  const id = await startCheckout(rep.report_hash);
  polarCheckouts.get(id)!.status = 'failed';
  const r = await post('/api/unlock', { encrypted_report: rep.encrypted_report, report_hash: rep.report_hash, polar_checkout_id: id });
  assert.equal(r.status, 400);
  assert.match(r.data.error, /not succeeded/);
  assert.equal(r.data.findings, undefined);
});

test('cancelled or abandoned checkout stays locked, and a new checkout then works', async () => {
  const rep = report('cancel');
  const abandoned = await startCheckout(rep.report_hash);
  for (const status of ['open', 'expired']) {
    polarCheckouts.get(abandoned)!.status = status;
    const r = await post('/api/unlock', { encrypted_report: rep.encrypted_report, report_hash: rep.report_hash, polar_checkout_id: abandoned });
    assert.equal(r.status, 400);
    assert.equal(r.data.findings, undefined);
  }
  const retry = await startCheckout(rep.report_hash);
  polarCheckouts.get(retry)!.status = 'succeeded';
  const ok = await post('/api/unlock', { encrypted_report: rep.encrypted_report, report_hash: rep.report_hash, polar_checkout_id: retry });
  assert.equal(ok.status, 200);
});

test('a paid receipt can re-open the same report but cannot unlock a different one', async () => {
  const rep = report('reuse-a');
  const other = report('reuse-b');
  const id = await startCheckout(rep.report_hash);
  polarCheckouts.get(id)!.status = 'succeeded';
  const first = await post('/api/unlock', { encrypted_report: rep.encrypted_report, report_hash: rep.report_hash, polar_checkout_id: id });
  const again = await post('/api/unlock', { encrypted_report: rep.encrypted_report, report_hash: rep.report_hash, polar_checkout_id: id });
  assert.equal(first.status, 200);
  assert.equal(again.status, 200);
  const stolen = await post('/api/unlock', { encrypted_report: other.encrypted_report, report_hash: other.report_hash, polar_checkout_id: id });
  assert.equal(stolen.status, 400);
  assert.equal(stolen.data.findings, undefined);
});

test('the $19 3-scan pack is no longer sold', async () => {
  const rep = report('pack3');
  const r = await post('/api/checkout', { product_type: 'pack3', report_hash: rep.report_hash });
  assert.equal(r.status, 400);
});

test('license keys are disabled unless ENABLE_LICENSE_KEYS=true', async () => {
  const rep = report('license');
  const before = polarRequests.length;
  const r = await post('/api/unlock', { encrypted_report: rep.encrypted_report, report_hash: rep.report_hash, license_key: 'SOME-KEY' });
  assert.equal(r.status, 400);
  assert.equal(r.data.findings, undefined);
  assert.equal(polarRequests.length, before, 'must not call Polar license activation');
});
