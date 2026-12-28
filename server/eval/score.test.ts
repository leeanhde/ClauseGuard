import test from 'node:test';
import assert from 'node:assert/strict';
import { EVAL_CASES } from './dataset.ts';
import { ALL_RISK_IDS, CLAUSE_LIBRARY } from './clauseLibrary.ts';
import { scoreCase, summarize, formatSummary, meetsThresholds } from './score.ts';
import { filterAndSortFindings } from '../filter.ts';

test('dataset has 30 cases: 20 with traps and 10 clean, unique ids', () => {
  assert.equal(EVAL_CASES.length, 30);
  assert.equal(EVAL_CASES.filter((c) => c.kind === 'trap').length, 20);
  assert.equal(EVAL_CASES.filter((c) => c.kind === 'clean').length, 10);
  assert.equal(new Set(EVAL_CASES.map((c) => c.id)).size, 30);
  for (const c of EVAL_CASES) {
    if (c.kind === 'trap') assert.ok(c.expected.length > 0, `${c.id} has no traps`);
    else assert.equal(c.expected.length, 0, `${c.id} should be clean`);
  }
});

test('every risk appears in at least two trap contracts, HIGH risks in at least three', () => {
  const counts = new Map<string, number>();
  for (const c of EVAL_CASES) for (const e of c.expected) counts.set(e.risk_id, (counts.get(e.risk_id) ?? 0) + 1);
  for (const id of ALL_RISK_IDS) {
    const min = CLAUSE_LIBRARY[id].severity === 'HIGH' ? 3 : 2;
    assert.ok((counts.get(id) ?? 0) >= min, `${id} appears ${counts.get(id) ?? 0} times, need ${min}`);
  }
});

test('every toxic phrasing used in a contract is present verbatim, and no unused toxic text leaks in', () => {
  for (const c of EVAL_CASES) {
    const expectedIds = new Set(c.expected.map((e) => e.risk_id));
    for (const id of ALL_RISK_IDS) {
      const leaked = CLAUSE_LIBRARY[id].toxic.filter((t) => t && c.text.includes(t));
      if (!expectedIds.has(id)) assert.equal(leaked.length, 0, `${c.id} leaks toxic text for ${id}`);
    }
  }
});

test('toxic quotes survive the production hallucination filter', () => {
  for (const c of EVAL_CASES) {
    for (const e of c.expected) {
      const quote = CLAUSE_LIBRARY[e.risk_id].toxic.find((t) => t && c.text.includes(t));
      if (!quote) continue; // missing-protection variant
      const { findings } = filterAndSortFindings(
        [
          {
            risk_id: e.risk_id,
            finding_type: 'toxic_clause',
            category: 'Payment & Cash Flow',
            severity: e.severity,
            clause_title: 't',
            section_reference: 's',
            exact_quote: quote,
            why_it_hurts: 'w',
            suggested_redline: 'r',
            negotiation_email: 'e',
          },
        ],
        c.text
      );
      assert.equal(findings.length, 1, `${c.id}/${e.risk_id} quote rejected by filter`);
    }
  }
});

test('scoreCase counts caught, missed and false alarms; duplicates count once', () => {
  const c = EVAL_CASES.find((x) => x.id === 'trap-02')!; // background_ip_grab, ip_transfer_before_payment, uncapped_liability
  const s = scoreCase(c, [
    { risk_id: 'background_ip_grab', severity: 'HIGH' },
    { risk_id: 'background_ip_grab', severity: 'HIGH' },
    { risk_id: 'uncapped_liability', severity: 'MEDIUM' },
    { risk_id: 'exclusivity_clause', severity: 'HIGH' },
  ]);
  assert.deepEqual(s.caught.sort(), ['background_ip_grab', 'uncapped_liability']);
  assert.deepEqual(s.missed, ['ip_transfer_before_payment']);
  assert.deepEqual(s.falseAlarms, ['exclusivity_clause']);
});

test('summarize computes HIGH catch rate, false-alarm rate and treats errors as missed', () => {
  const perfect = EVAL_CASES.map((c) => scoreCase(c, c.expected));
  const sum = summarize(perfect);
  assert.equal(sum.catchRate, 1);
  assert.equal(sum.highCatchRate, 1);
  assert.equal(sum.falseAlarmRate, 0);
  assert.equal(meetsThresholds(sum), true);

  const withError = EVAL_CASES.map((c, i) => scoreCase(c, i === 0 ? null : c.expected));
  const sum2 = summarize(withError);
  assert.equal(sum2.errors, 1);
  assert.ok(sum2.catchRate < 1);

  const noisy = EVAL_CASES.map((c) =>
    scoreCase(c, c.kind === 'clean' ? [{ risk_id: 'exclusivity_clause', severity: 'HIGH' }] : c.expected)
  );
  const sum3 = summarize(noisy);
  assert.equal(sum3.cleanCasesWithAlarm, 10);
  assert.ok(sum3.falseAlarmRate > 0.1);
  assert.equal(meetsThresholds(sum3), false);
  assert.match(formatSummary(sum3), /False alarms/);
});
