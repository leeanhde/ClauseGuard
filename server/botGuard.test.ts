/**
 * A6: the proof-of-work guard must work when Cloud Run runs more than one instance.
 * - The signing key comes from REPORT_SECRET_KEY (the variable that is actually configured),
 *   so a challenge issued by instance A verifies on instance B.
 * - Used nonces live in a shared store, so a solved challenge cannot be replayed on another instance.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {
  BotChallengeGuard,
  FirestoreNonceStore,
  InMemoryNonceStore,
  solveProofOfWork,
} from './botGuard.ts';

const KEY = crypto.randomBytes(32).toString('hex');

function withEnv<T>(vars: Record<string, string | undefined>, fn: () => Promise<T>): Promise<T> {
  const saved: Record<string, string | undefined> = {};
  for (const [k, v] of Object.entries(vars)) {
    saved[k] = process.env[k];
    if (v === undefined) delete process.env[k];
    else process.env[k] = v;
  }
  return fn().finally(() => {
    for (const [k, v] of Object.entries(saved)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
  });
}

test('two instances sharing REPORT_SECRET_KEY and a nonce store: cross-instance verify works, replay is blocked', () =>
  withEnv({ REPORT_SECRET_KEY: KEY, REPORT_ENCRYPTION_SECRET: undefined }, async () => {
    const store = new InMemoryNonceStore();
    const instanceA = new BotChallengeGuard({ difficultyBits: 8, nonceStore: store });
    const instanceB = new BotChallengeGuard({ difficultyBits: 8, nonceStore: store });

    const challenge = instanceA.issue();
    const solution = solveProofOfWork(challenge.nonce, challenge.difficulty);

    assert.equal((await instanceB.verify({ token: challenge.token, solution })).valid, true);
    const replay = await instanceA.verify({ token: challenge.token, solution });
    assert.equal(replay.valid, false);
    assert.match(replay.reason ?? '', /already used/);
  }));

test('REPORT_ENCRYPTION_SECRET alone is ignored; different REPORT_SECRET_KEY values do not verify each other', () =>
  withEnv({ REPORT_ENCRYPTION_SECRET: 'legacy-secret-value-123456', REPORT_SECRET_KEY: KEY }, async () => {
    const a = new BotChallengeGuard({ difficultyBits: 8 });
    const challenge = a.issue();
    const solution = solveProofOfWork(challenge.nonce, challenge.difficulty);

    await withEnv({ REPORT_SECRET_KEY: crypto.randomBytes(32).toString('hex') }, async () => {
      const b = new BotChallengeGuard({ difficultyBits: 8 });
      assert.equal((await b.verify({ token: challenge.token, solution })).valid, false);
    });
    assert.equal((await a.verify({ token: challenge.token, solution })).valid, true);
  }));

test('production refuses to run the guard without REPORT_SECRET_KEY', () =>
  withEnv({ NODE_ENV: 'production', REPORT_SECRET_KEY: undefined }, async () => {
    assert.throws(() => new BotChallengeGuard().issue(), /REPORT_SECRET_KEY/);
  }));

test('FirestoreNonceStore claims a nonce once (create with documentId, 409 on duplicate)', async () => {
  const created = new Set<string>();
  const requests: string[] = [];
  const fakeFetch = (async (url: string, init?: RequestInit) => {
    requests.push(`${init?.method ?? 'GET'} ${url}`);
    const id = new URL(url).searchParams.get('documentId')!;
    if (created.has(id)) return new Response('{"error":{"status":"ALREADY_EXISTS"}}', { status: 409 });
    created.add(id);
    return new Response('{}', { status: 200 });
  }) as unknown as typeof fetch;

  const store = new FirestoreNonceStore({
    projectId: 'demo-project',
    getAccessToken: async () => 'test-token',
    fetchImpl: fakeFetch,
  });
  const exp = Date.now() + 60_000;
  assert.equal(await store.claim('abc123', exp), true);
  assert.equal(await store.claim('abc123', exp), false);
  assert.match(requests[0], /^POST https:\/\/firestore\.googleapis\.com\/v1\/projects\/demo-project\/databases\/\(default\)\/documents\/bot_nonces\?documentId=abc123$/);
});

test('FirestoreNonceStore falls back to local memory when Firestore is unreachable', async () => {
  const store = new FirestoreNonceStore({
    projectId: 'demo-project',
    getAccessToken: async () => 'test-token',
    fetchImpl: (async () => {
      throw new Error('network down');
    }) as unknown as typeof fetch,
  });
  const exp = Date.now() + 60_000;
  assert.equal(await store.claim('abcd01', exp), true);
  assert.equal(await store.claim('abcd01', exp), false);
});

test('HTTP: challenge issued by one server instance passes the bot check on another', () =>
  withEnv({ REPORT_SECRET_KEY: KEY, TURNSTILE_SECRET_KEY: undefined, GCP_PROJECT_ID: undefined }, async () => {
    const { createApiApp } = await import('./index.ts');
    const servers = [createApiApp().listen(0), createApiApp().listen(0)];
    await Promise.all(servers.map((s) => new Promise((r) => s.once('listening', r))));
    const url = (i: number) => `http://127.0.0.1:${(servers[i].address() as { port: number }).port}`;
    try {
      const challenge = (await (await fetch(`${url(0)}/api/scan-challenge`)).json()) as {
        token: string;
        nonce: string;
        difficulty: number;
      };
      const solution = solveProofOfWork(challenge.nonce, challenge.difficulty);
      const res = await fetch(`${url(1)}/api/scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Text is deliberately too short: passing the bot check means we reach the 400 length check
        body: JSON.stringify({ text: 'short', botChallengeToken: challenge.token, botChallengeSolution: solution }),
      });
      const body = (await res.json()) as { error: string };
      assert.equal(res.status, 400, body.error);
      assert.match(body.error, /at least 40 characters/);
    } finally {
      servers.forEach((s) => s.close());
    }
  }));
