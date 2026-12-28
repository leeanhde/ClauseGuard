import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeContractWithGemini, type InteractionsClient } from './gemini.ts';
import { estimateCostUsd, UsageMeter } from './usage.ts';
import type { Finding } from '../shared/types.ts';

const CONTRACT = 'Client shall pay each invoice within ninety (90) days. Contractor may use subcontractors.';

function finding(risk_id: string, severity: Finding['severity']): Finding {
  return {
    risk_id,
    finding_type: 'toxic_clause',
    category: 'Payment & Cash Flow',
    severity,
    clause_title: risk_id,
    section_reference: '1',
    exact_quote: 'Client shall pay each invoice within ninety (90) days.',
    why_it_hurts: 'w',
    suggested_redline: 'r',
    negotiation_email: 'e',
  };
}

const SCAN = {
  is_valid_contract: true,
  rejection_reason: null,
  contract_summary: {
    document_type: 'MSA',
    overall_risk_score: 60,
    risk_level: 'HIGH',
    high_risk_count: 1,
    medium_risk_count: 1,
    low_risk_count: 0,
    executive_summary: 's',
  },
  findings: [finding('net_60_90_terms', 'MEDIUM'), finding('strict_subcontracting_ban', 'MEDIUM')],
};

function fake(outputs: Array<{ status?: string; output_text?: string; usage?: any } | Error>) {
  const calls: any[] = [];
  const client: InteractionsClient = {
    interactions: {
      create: async (p: any) => {
        calls.push(p);
        const next = outputs.shift();
        if (!next) throw new Error('unexpected call');
        if (next instanceof Error) throw next;
        return next;
      },
    },
  };
  return { client, calls };
}

test('verify pass is off by default: one model call only', async () => {
  const { client, calls } = fake([{ status: 'completed', output_text: JSON.stringify(SCAN) }]);
  const r = await analyzeContractWithGemini({ text: CONTRACT }, { client });
  assert.equal(calls.length, 1);
  assert.equal(r.findings.length, 2);
});

test('verify pass drops rejected findings and applies corrected severity', async () => {
  const verdicts = {
    verdicts: [
      { index: 0, keep: true, severity: 'HIGH', reason: 'Net 90 delays cash.' },
      { index: 1, keep: false, severity: 'LOW', reason: 'Contract allows subcontractors.' },
    ],
  };
  const { client, calls } = fake([
    { status: 'completed', output_text: JSON.stringify(SCAN) },
    { status: 'completed', output_text: JSON.stringify(verdicts) },
  ]);
  const r = await analyzeContractWithGemini({ text: CONTRACT }, { client, verify: true });
  assert.equal(calls.length, 2);
  assert.deepEqual(
    r.findings.map((f) => [f.risk_id, f.severity]),
    [['net_60_90_terms', 'HIGH']]
  );
  // The verifier sees the contract and the findings, not the redline/email copy.
  const verifyInput = JSON.stringify(calls[1].input);
  assert.match(verifyInput, /net_60_90_terms/);
  assert.doesNotMatch(verifyInput, /negotiation_email/);
});

test('verify pass fails open: verifier error keeps the original findings', async () => {
  const { client } = fake([
    { status: 'completed', output_text: JSON.stringify(SCAN) },
    new Error('500 INTERNAL'),
  ]);
  const r = await analyzeContractWithGemini({ text: CONTRACT }, { client, verify: true });
  assert.equal(r.findings.length, 2);
});

test('findings without a verdict are kept unchanged', async () => {
  const { client } = fake([
    { status: 'completed', output_text: JSON.stringify(SCAN) },
    { status: 'completed', output_text: JSON.stringify({ verdicts: [{ index: 1, keep: false, severity: 'LOW', reason: 'x' }] }) },
  ]);
  const r = await analyzeContractWithGemini({ text: CONTRACT }, { client, verify: true });
  assert.deepEqual(r.findings.map((f) => f.risk_id), ['net_60_90_terms']);
});

test('UsageMeter sums tokens across scan, retry and verify calls', async () => {
  const meter = new UsageMeter();
  const { client } = fake([
    { status: 'incomplete', output_text: '{', usage: { total_input_tokens: 1000, total_output_tokens: 4096 } },
    { status: 'completed', output_text: JSON.stringify(SCAN), usage: { total_input_tokens: 1000, total_output_tokens: 3000, total_thought_tokens: 500 } },
    { status: 'completed', output_text: JSON.stringify({ verdicts: [] }), usage: { total_input_tokens: 1500, total_output_tokens: 200 } },
  ]);
  await analyzeContractWithGemini({ text: CONTRACT }, { client, verify: true, usage: meter });
  assert.deepEqual(meter.totals(), { calls: 3, inputTokens: 3500, outputTokens: 7796 });
});

test('estimateCostUsd uses per-million prices and counts thought tokens as output', () => {
  const cost = estimateCostUsd({ calls: 1, inputTokens: 2_000_000, outputTokens: 1_000_000 }, { inputPerM: 0.1, outputPerM: 0.4 });
  assert.equal(cost, 0.6);
  assert.equal(estimateCostUsd({ calls: 1, inputTokens: 1, outputTokens: 1 }, null), null);
});
