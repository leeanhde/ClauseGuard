import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { SlidingWindowRateLimiter } from './rateLimit.ts';
import { verifyPolarWebhookSignature } from './polarWebhook.ts';
import {
  BotChallengeGuard,
  sanitizePaymentError,
  sanitizeScanError,
  solveProofOfWork,
} from './botGuard.ts';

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

test('BotChallengeGuard verifies valid single-use PoW challenge and blocks replay, tampering, and expiry', async () => {
  const guard = new BotChallengeGuard({
    difficultyBits: 8,
    ttlMs: 60_000,
    signingKey: crypto.randomBytes(32),
  });
  const t0 = 1_765_000_000_000;
  const challenge = guard.issue(t0);
  const solution = solveProofOfWork(challenge.nonce, challenge.difficulty);

  // Missing proof blocked
  assert.equal((await guard.verify(undefined, t0 + 1000)).valid, false);

  // Tampered token blocked
  assert.equal(
    (await guard.verify({ token: `${challenge.token}x`, solution }, t0 + 1000)).valid,
    false
  );

  // Expired challenge blocked
  assert.equal(
    (await guard.verify({ token: challenge.token, solution }, t0 + 120_000)).valid,
    false
  );

  // Valid single-use submission succeeds
  assert.equal(
    (await guard.verify({ token: challenge.token, solution }, t0 + 1000)).valid,
    true
  );

  // Replay of same single-use challenge blocked
  assert.equal(
    (await guard.verify({ token: challenge.token, solution }, t0 + 2000)).valid,
    false
  );
});

test('sanitizeScanError and sanitizePaymentError never expose API keys, billing, or internal secrets', () => {
  const sensitiveErrors = [
    new Error('GEMINI_API_KEY is not configured on the server. Add a valid key in Settings > Secrets.'),
    new Error('HTTP 402 prepayment credits depleted at aistudio.google.com'),
    new Error('401 UNAUTHENTICATED ACCESS_TOKEN_TYPE_UNSUPPORTED AIzaFakeKey'),
    new Error('429 RESOURCE_EXHAUSTED quota exceeded'),
    new Error('Unexpected upstream stack: polar_oat_secret'),
  ];

  for (const err of sensitiveErrors) {
    const res = sanitizeScanError(err);
    const lower = res.error.toLowerCase();
    assert.ok(!lower.includes('api key'), `Leaked api key: ${res.error}`);
    assert.ok(!lower.includes('gemini'), `Leaked provider: ${res.error}`);
    assert.ok(!lower.includes('prepayment'), `Leaked billing: ${res.error}`);
    assert.ok(!lower.includes('settings > secrets'), `Leaked internal UI: ${res.error}`);
    assert.ok(!lower.includes('aiza'), `Leaked key prefix: ${res.error}`);
    assert.ok(!lower.includes('401') && !lower.includes('402') && !lower.includes('403'));
  }

  // Payment sanitizer keeps safe user messages and hides internal tokens
  const safeMsg = sanitizePaymentError(
    new Error('This license key is invalid or has no remaining scan credits.'),
    'Fallback'
  );
  assert.equal(safeMsg, 'This license key is invalid or has no remaining scan credits.');

  const hiddenMsg = sanitizePaymentError(
    new Error('Polar checkout creation failed (401): invalid POLAR_ACCESS_TOKEN'),
    'Checkout is temporarily unavailable. Please try again in a moment.'
  );
  assert.equal(hiddenMsg, 'Checkout is temporarily unavailable. Please try again in a moment.');
});
