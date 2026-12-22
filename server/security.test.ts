import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { SlidingWindowRateLimiter } from './rateLimit.ts';
import { verifyPolarWebhookSignature } from './polarWebhook.ts';

test('SlidingWindowRateLimiter allows up to maxRequests then blocks with Retry-After until window expires', () => {
  const limiter = new SlidingWindowRateLimiter({ maxRequests: 2, windowMs: 60_000 });
  const t0 = 1_700_000_000_000;

  const first = limiter.check('1.2.3.4', t0);
  assert.equal(first.allowed, true);
  assert.equal(first.remaining, 1);

  const second = limiter.check('1.2.3.4', t0 + 5_000);
  assert.equal(second.allowed, true);
  assert.equal(second.remaining, 0);

  const third = limiter.check('1.2.3.4', t0 + 10_000);
  assert.equal(third.allowed, false);
  assert.equal(third.remaining, 0);
  assert.ok(third.retryAfterSeconds >= 49 && third.retryAfterSeconds <= 51);

  // Different IP is independent
  const otherIp = limiter.check('5.6.7.8', t0 + 10_000);
  assert.equal(otherIp.allowed, true);

  // After window expires, IP is allowed again
  const afterWindow = limiter.check('1.2.3.4', t0 + 61_000);
  assert.equal(afterWindow.allowed, true);
});

test('verifyPolarWebhookSignature accepts valid Standard Webhooks HMAC-SHA256 signature and rejects tampering/replay', () => {
  const secretRaw = crypto.randomBytes(24);
  const secret = `whsec_${secretRaw.toString('base64')}`;
  const webhookId = 'msg_test_12345';
  const nowSec = 1_765_000_000;
  const timestamp = String(nowSec);
  const body = JSON.stringify({ type: 'order.paid', data: { id: 'ord_1' } });

  const sig = crypto
    .createHmac('sha256', secretRaw)
    .update(`${webhookId}.${timestamp}.${body}`, 'utf8')
    .digest('base64');

  const validRes = verifyPolarWebhookSignature({
    rawBody: body,
    webhookId,
    webhookTimestamp: timestamp,
    webhookSignature: `v1,${sig}`,
    secret,
    nowSeconds: nowSec + 10,
  });
  assert.equal(validRes.valid, true);

  // Tampered body must fail
  const tamperedRes = verifyPolarWebhookSignature({
    rawBody: body.replace('ord_1', 'ord_2'),
    webhookId,
    webhookTimestamp: timestamp,
    webhookSignature: `v1,${sig}`,
    secret,
    nowSeconds: nowSec + 10,
  });
  assert.equal(tamperedRes.valid, false);

  // Stale replay (>5 minutes old) must fail
  const replayRes = verifyPolarWebhookSignature({
    rawBody: body,
    webhookId,
    webhookTimestamp: timestamp,
    webhookSignature: `v1,${sig}`,
    secret,
    nowSeconds: nowSec + 400,
  });
  assert.equal(replayRes.valid, false);
});
