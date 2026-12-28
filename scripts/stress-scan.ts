/**
 * A2 acceptance check (needs a real GEMINI_API_KEY in the environment / .env):
 *   bunx tsx scripts/stress-scan.ts            # 5 runs
 *   bunx tsx scripts/stress-scan.ts 3          # custom run count
 *
 * Scans the synthetic 24-trap contract N times and reports, per run: success or the error
 * class, number of findings, and how many of the 24 risk ids were returned. It never prints
 * contract text or model output.
 */
import 'dotenv/config';
import { analyzeContractWithGemini } from '../server/gemini.ts';
import { ALL_24_RISK_IDS, ALL_24_TRAPS_CONTRACT } from '../server/fixtures/all24Traps.ts';

const runs = Math.max(1, Number.parseInt(process.argv[2] || '5', 10) || 5);
let successes = 0;

for (let i = 1; i <= runs; i++) {
  const started = Date.now();
  try {
    const result = await analyzeContractWithGemini({ text: ALL_24_TRAPS_CONTRACT });
    const ids = new Set(result.findings.map((f) => f.risk_id));
    const covered = ALL_24_RISK_IDS.filter((id) => ids.has(id)).length;
    successes += 1;
    console.log(
      `run ${i}: OK  findings=${result.findings.length} covered=${covered}/24 ms=${Date.now() - started}`
    );
  } catch (err) {
    const name = err instanceof Error ? err.name : 'Error';
    console.log(`run ${i}: FAIL ${name} ms=${Date.now() - started}`);
  }
}

console.log(`\n${successes}/${runs} scans completed without truncation or parse errors.`);
process.exit(successes === runs ? 0 : 1);
