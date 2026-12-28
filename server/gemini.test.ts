import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeContractWithGemini,
  DEFAULT_MAX_OUTPUT_TOKENS,
  ScanOutputTruncatedError,
  type InteractionsClient,
} from './gemini.ts';
import { sanitizeScanError } from './botGuard.ts';

const VALID_RESULT = {
  is_valid_contract: true,
  rejection_reason: null,
  contract_summary: {
    document_type: 'Freelance Agreement',
    overall_risk_score: 70,
    risk_level: 'HIGH',
    high_risk_count: 1,
    medium_risk_count: 0,
    low_risk_count: 0,
    executive_summary: 'Test.',
  },
  findings: [],
};

const CONTRACT_TEXT = 'This Freelance Services Agreement is entered into by Client and Contractor.';

function fakeClient(responses: Array<{ status?: string; output_text?: string }>) {
  const calls: Array<Record<string, any>> = [];
  const client: InteractionsClient = {
    interactions: {
      create: async (params: Record<string, any>) => {
        calls.push(params);
        const next = responses.shift();
        if (!next) throw new Error('unexpected extra call');
        return next;
      },
    },
  };
  return { client, calls };
}

test('default max_output_tokens is large enough for 24 full findings (>4096)', async () => {
  assert.ok(DEFAULT_MAX_OUTPUT_TOKENS >= 16384);
  const { client, calls } = fakeClient([
    { status: 'completed', output_text: JSON.stringify(VALID_RESULT) },
  ]);
  const result = await analyzeContractWithGemini({ text: CONTRACT_TEXT }, { client });
  assert.equal(result.is_valid_contract, true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].generation_config.max_output_tokens, DEFAULT_MAX_OUTPUT_TOKENS);
});

test('incomplete (truncated) output is retried once with a larger budget', async () => {
  const { client, calls } = fakeClient([
    { status: 'incomplete', output_text: '{"is_valid_contract": true, "findings": [{"risk_' },
    { status: 'completed', output_text: JSON.stringify(VALID_RESULT) },
  ]);
  const result = await analyzeContractWithGemini({ text: CONTRACT_TEXT }, { client });
  assert.equal(result.is_valid_contract, true);
  assert.equal(calls.length, 2);
  assert.ok(
    calls[1].generation_config.max_output_tokens > calls[0].generation_config.max_output_tokens
  );
});

test('unparseable JSON with completed status is treated as truncation and retried', async () => {
  const { client, calls } = fakeClient([
    { status: 'completed', output_text: '{"is_valid_contract": true, "findings": [' },
    { status: 'completed', output_text: JSON.stringify(VALID_RESULT) },
  ]);
  await analyzeContractWithGemini({ text: CONTRACT_TEXT }, { client });
  assert.equal(calls.length, 2);
});

test('two truncated outputs in a row raise ScanOutputTruncatedError (no third call)', async () => {
  const { client, calls } = fakeClient([
    { status: 'incomplete', output_text: '{"a":' },
    { status: 'incomplete', output_text: '{"a":' },
  ]);
  await assert.rejects(
    analyzeContractWithGemini({ text: CONTRACT_TEXT }, { client }),
    (err: unknown) => err instanceof ScanOutputTruncatedError
  );
  assert.equal(calls.length, 2);
});

test('JSON missing the findings array is rejected as malformed and retried', async () => {
  const { client, calls } = fakeClient([
    { status: 'completed', output_text: '{"is_valid_contract": true}' },
    { status: 'completed', output_text: JSON.stringify(VALID_RESULT) },
  ]);
  await analyzeContractWithGemini({ text: CONTRACT_TEXT }, { client });
  assert.equal(calls.length, 2);
});

test('sanitizeScanError maps truncation to a clear, non-generic user message', () => {
  const sanitized = sanitizeScanError(new ScanOutputTruncatedError());
  assert.equal(sanitized.status, 502);
  assert.match(sanitized.error, /too long|split/i);
  assert.doesNotMatch(sanitized.error, /GEMINI|token/i);
});
