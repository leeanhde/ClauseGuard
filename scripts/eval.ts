/**
 * A3 evaluation runner.
 *
 *   bun run eval                 # scan all 30 synthetic contracts with the real model (needs GEMINI_API_KEY)
 *   bun run eval -- --mock       # no API calls: predictions = answer key (checks the pipeline only)
 *   bun run eval -- --only trap-03,clean-02
 *   bun run eval -- --concurrency 2
 *   bun run eval -- --verify     # add the second verification pass (A4); compare with a run without it
 *   bun run eval -- --answer-key # rewrite eval/ANSWER_KEY.md for human review
 *
 * Prints catch rate, HIGH catch rate, false-alarm rate and misses. Writes per-case scores
 * (risk ids only, no model text) to eval/results/<timestamp>.json, which is git-ignored.
 * Exit code is 0 when the A4 thresholds are met.
 */
import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { EVAL_CASES, type EvalCase } from '../server/eval/dataset.ts';
import { scoreCase, summarize, formatSummary, meetsThresholds, type CaseScore } from '../server/eval/score.ts';
import { filterAndSortFindings } from '../server/filter.ts';
import { analyzeContractWithGemini } from '../server/gemini.ts';
import { UsageMeter, estimateCostUsd, pricingFromEnv } from '../server/usage.ts';

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const option = (name: string) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');

if (flag('--answer-key')) {
  const out = path.join(root, 'eval', 'ANSWER_KEY.md');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const body = [
    '# Đáp án bộ đánh giá (A3)',
    '',
    'Tự động tạo bởi `bun run eval -- --answer-key`. Hợp đồng do AI tự soạn để kiểm thử, không phải hợp đồng thật.',
    '',
    'Cách đọc tay: chọn 5 hợp đồng bất kỳ, đọc toàn văn, rồi kiểm tra (1) mỗi lỗi trong đáp án có thật sự nằm trong hợp đồng, (2) không có lỗi nào khác ngoài đáp án. Hợp đồng `clean-*` phải không có lỗi nào.',
    '',
    ...EVAL_CASES.flatMap((c) => [
      `## ${c.id}: ${c.title}`,
      '',
      c.expected.length
        ? `**Đáp án:** ${c.expected.map((e) => `\`${e.risk_id}\` (${e.severity})`).join(', ')}`
        : '**Đáp án:** không có lỗi',
      '',
      '```text',
      c.text,
      '```',
      '',
    ]),
  ].join('\n');
  fs.writeFileSync(out, body, 'utf8');
  console.log(`Wrote ${path.relative(root, out)}`);
  process.exit(0);
}

const mock = flag('--mock');
const verify = flag('--verify');
const meter = new UsageMeter();
const only = option('--only')?.split(',').map((s) => s.trim());
const concurrency = Math.max(1, Number.parseInt(option('--concurrency') || '3', 10) || 3);
const cases = only ? EVAL_CASES.filter((c) => only.includes(c.id)) : EVAL_CASES;

async function runCase(c: EvalCase): Promise<CaseScore> {
  if (mock) return scoreCase(c, c.expected);
  try {
    const raw = await analyzeContractWithGemini({ text: c.text }, { verify, usage: meter });
    if (!raw.is_valid_contract) return scoreCase(c, []);
    const { findings } = filterAndSortFindings(raw.findings || [], c.text);
    return scoreCase(c, findings.map((f) => ({ risk_id: f.risk_id, severity: f.severity })));
  } catch (err) {
    console.log(`  ${c.id}: ERROR ${err instanceof Error ? err.name + ': ' + err.message.slice(0, 120) : 'unknown'}`);
    return scoreCase(c, null);
  }
}

const scores: CaseScore[] = new Array(cases.length);
let next = 0;
async function worker() {
  while (next < cases.length) {
    const i = next++;
    scores[i] = await runCase(cases[i]);
    const s = scores[i];
    console.log(
      `  ${s.id}: caught ${s.caught.length}/${s.expected.length}` +
        (s.missed.length ? `  missed [${s.missed.join(', ')}]` : '') +
        (s.falseAlarms.length ? `  false [${s.falseAlarms.join(', ')}]` : '')
    );
  }
}

console.log(`Running ${cases.length} cases${mock ? ' (mock)' : ''}${verify ? ' with verify pass' : ''}...`);
await Promise.all(Array.from({ length: Math.min(concurrency, cases.length) }, worker));

const summary = summarize(scores);
console.log('\n' + formatSummary(summary));

const usage = meter.totals();
const perScan = {
  calls: usage.calls / Math.max(1, cases.length),
  inputTokens: Math.round(usage.inputTokens / Math.max(1, cases.length)),
  outputTokens: Math.round(usage.outputTokens / Math.max(1, cases.length)),
};
const costPerScan = estimateCostUsd(perScan, pricingFromEnv());
if (!mock) {
  console.log(
    `Per scan: ${perScan.calls.toFixed(2)} model calls, ${perScan.inputTokens} input + ${perScan.outputTokens} output tokens` +
      (costPerScan === null
        ? '  (set GEMINI_PRICE_INPUT_PER_M and GEMINI_PRICE_OUTPUT_PER_M to see $)'
        : `  = $${costPerScan.toFixed(4)}${costPerScan > 0.1 ? '  ABOVE $0.10 LIMIT' : ''}`)
  );
}

if (!mock) {
  const dir = path.join(root, 'eval', 'results');
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
  fs.writeFileSync(
    file,
    JSON.stringify({ model: process.env.GEMINI_MODEL || 'default', verify, summary, perScan, costPerScan, scores }, null, 2)
  );
  console.log(`\nSaved ${path.relative(root, file)}`);
}

process.exit(meetsThresholds(summary) ? 0 : 1);
