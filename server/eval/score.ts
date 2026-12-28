import type { Severity } from '../../shared/types.ts';
import type { EvalCase } from './dataset.ts';

export interface PredictedFinding {
  risk_id: string;
  severity: Severity;
}

export interface CaseScore {
  id: string;
  kind: EvalCase['kind'];
  error: boolean;
  expected: string[];
  expectedHigh: string[];
  predicted: string[];
  caught: string[];
  missed: string[];
  falseAlarms: string[];
}

export interface EvalSummary {
  cases: number;
  errors: number;
  expectedTotal: number;
  caught: number;
  catchRate: number;
  highExpected: number;
  highCaught: number;
  highCatchRate: number;
  predictedTotal: number;
  falseAlarms: number;
  falseAlarmRate: number;
  cleanCasesWithAlarm: number;
  missedByRisk: Record<string, number>;
  falseAlarmsByRisk: Record<string, number>;
}

/** Targets from PLAN.md A4: catch >= 90% of HIGH risks, at most 10% of warnings wrong. */
export const THRESHOLDS = { highCatchRate: 0.9, maxFalseAlarmRate: 0.1 } as const;

/** `predicted === null` means the scan failed; every expected risk then counts as missed. */
export function scoreCase(c: EvalCase, predicted: PredictedFinding[] | null): CaseScore {
  const expected = c.expected.map((e) => e.risk_id as string);
  const expectedHigh = c.expected.filter((e) => e.severity === 'HIGH').map((e) => e.risk_id as string);
  const predictedIds = predicted ? [...new Set(predicted.map((p) => p.risk_id))] : [];
  const expectedSet = new Set(expected);
  const predictedSet = new Set(predictedIds);
  return {
    id: c.id,
    kind: c.kind,
    error: predicted === null,
    expected,
    expectedHigh,
    predicted: predictedIds,
    caught: expected.filter((id) => predictedSet.has(id)),
    missed: expected.filter((id) => !predictedSet.has(id)),
    falseAlarms: predictedIds.filter((id) => !expectedSet.has(id)),
  };
}

function ratio(num: number, den: number, empty: number): number {
  return den === 0 ? empty : num / den;
}

export function summarize(scores: CaseScore[]): EvalSummary {
  const missedByRisk: Record<string, number> = {};
  const falseAlarmsByRisk: Record<string, number> = {};
  let expectedTotal = 0;
  let caught = 0;
  let highExpected = 0;
  let highCaught = 0;
  let predictedTotal = 0;
  let falseAlarms = 0;
  let cleanCasesWithAlarm = 0;

  for (const s of scores) {
    expectedTotal += s.expected.length;
    caught += s.caught.length;
    highExpected += s.expectedHigh.length;
    highCaught += s.expectedHigh.filter((id) => s.caught.includes(id)).length;
    predictedTotal += s.predicted.length;
    falseAlarms += s.falseAlarms.length;
    if (s.kind === 'clean' && s.falseAlarms.length > 0) cleanCasesWithAlarm += 1;
    for (const id of s.missed) missedByRisk[id] = (missedByRisk[id] ?? 0) + 1;
    for (const id of s.falseAlarms) falseAlarmsByRisk[id] = (falseAlarmsByRisk[id] ?? 0) + 1;
  }

  return {
    cases: scores.length,
    errors: scores.filter((s) => s.error).length,
    expectedTotal,
    caught,
    catchRate: ratio(caught, expectedTotal, 1),
    highExpected,
    highCaught,
    highCatchRate: ratio(highCaught, highExpected, 1),
    predictedTotal,
    falseAlarms,
    falseAlarmRate: ratio(falseAlarms, predictedTotal, 0),
    cleanCasesWithAlarm,
    missedByRisk,
    falseAlarmsByRisk,
  };
}

export function meetsThresholds(s: EvalSummary): boolean {
  return s.highCatchRate >= THRESHOLDS.highCatchRate && s.falseAlarmRate <= THRESHOLDS.maxFalseAlarmRate;
}

const pct = (x: number) => `${(x * 100).toFixed(1)}%`;

function topList(map: Record<string, number>): string {
  const entries = Object.entries(map).sort((a, b) => b[1] - a[1]);
  return entries.length ? entries.map(([id, n]) => `${id} x${n}`).join(', ') : 'none';
}

export function formatSummary(s: EvalSummary): string {
  return [
    `Cases: ${s.cases} (scan errors: ${s.errors})`,
    `Caught (all severities): ${s.caught}/${s.expectedTotal} = ${pct(s.catchRate)}`,
    `Caught HIGH: ${s.highCaught}/${s.highExpected} = ${pct(s.highCatchRate)}  (target >= ${pct(THRESHOLDS.highCatchRate)})`,
    `False alarms: ${s.falseAlarms}/${s.predictedTotal} warnings = ${pct(s.falseAlarmRate)}  (target <= ${pct(THRESHOLDS.maxFalseAlarmRate)})`,
    `Clean contracts with any false alarm: ${s.cleanCasesWithAlarm}`,
    `Missed: ${s.expectedTotal - s.caught}  [${topList(s.missedByRisk)}]`,
    `False alarms by risk: [${topList(s.falseAlarmsByRisk)}]`,
    `Result: ${meetsThresholds(s) ? 'PASS' : 'FAIL'}`,
  ].join('\n');
}
