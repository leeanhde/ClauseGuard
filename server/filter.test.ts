import test from 'node:test';
import assert from 'node:assert/strict';
import { filterAndSortFindings, isQuoteVerified, normalizeText } from './filter';
import type { Finding } from '../shared/types';

const SAMPLE_SOURCE = `
2. FEES & PAYMENT
Invoices are payable within ninety (90) days following Client’s receipt of pay-
ment from Client's end customer for the underlying project.

6. LIABILITY & INDEMNIFICATION
Contractor shall indemnify, defend, and hold harmless Client from any and all claims, damages, losses, and legal fees arising out of or related to this Agreement, with no limit or cap on Contractor's financial liability.
`;

function makeFinding(overrides: Partial<Finding>): Finding {
  return {
    risk_id: 'uncapped_liability',
    finding_type: 'toxic_clause',
    category: 'Liability & Restrictions',
    severity: 'HIGH',
    clause_title: 'Uncapped Liability',
    section_reference: 'Section 6',
    exact_quote: null,
    why_it_hurts: 'Exposes personal savings.',
    suggested_redline: 'Liability capped at fees paid.',
    negotiation_email: 'Hi, can we cap liability?',
    ...overrides,
  };
}

test('normalizeText removes hyphenated line breaks and normalizes smart quotes', () => {
  const norm = normalizeText('Client’s receipt of pay-\nment from “end” customer.');
  assert.equal(norm, 'client s receipt of payment from end customer');
});

test('isQuoteVerified passes direct normalized match and >=85% fuzzy token overlap', () => {
  const exactWithArtifacts =
    "Invoices are payable within ninety (90) days following Client's receipt of payment from Client's end customer";
  assert.equal(isQuoteVerified(exactWithArtifacts, SAMPLE_SOURCE), true);

  // Minor 1-word OCR discrepancy across 15 tokens (~93% overlap) -> should pass
  const nearMatch =
    "Contractor shall indemnify, defend, and hold harmless Client from any and all claims, damages, losses, and attorney fees arising out of this Agreement";
  assert.equal(isQuoteVerified(nearMatch, SAMPLE_SOURCE), true);

  // Completely fabricated quote -> should fail
  const hallucinated =
    'Contractor must pay a $50,000 penalty for missing any weekly status call without excuse.';
  assert.equal(isQuoteVerified(hallucinated, SAMPLE_SOURCE), false);
});

test('filterAndSortFindings keeps missing_protection, drops hallucinated toxic_clause, and sorts HIGH -> MEDIUM -> LOW', () => {
  const findings: Finding[] = [
    makeFinding({
      risk_id: 'no_late_interest',
      finding_type: 'missing_protection',
      category: 'Payment & Cash Flow',
      severity: 'MEDIUM',
      clause_title: 'No Late Payment Interest',
      section_reference: 'Section 2 (Payment)',
      exact_quote: null,
    }),
    makeFinding({
      risk_id: 'hallucinated_trap',
      finding_type: 'toxic_clause',
      severity: 'HIGH',
      clause_title: 'Fake Clause',
      exact_quote: 'This sentence does not exist anywhere in the contract whatsoever.',
    }),
    makeFinding({
      risk_id: 'missing_kill_fee',
      finding_type: 'missing_protection',
      category: 'Payment & Cash Flow',
      severity: 'HIGH',
      clause_title: 'Missing Kill Fee',
      section_reference: 'Section 4',
      exact_quote: null,
    }),
    makeFinding({
      risk_id: 'uncapped_liability',
      finding_type: 'toxic_clause',
      severity: 'HIGH',
      clause_title: 'Uncapped Liability',
      exact_quote:
        "with no limit or cap on Contractor's financial liability.",
    }),
    makeFinding({
      risk_id: 'unfavorable_venue',
      finding_type: 'missing_protection',
      category: 'Liability & Restrictions',
      severity: 'LOW',
      clause_title: 'No Arbitration Clause',
      exact_quote: null,
    }),
  ];

  const result = filterAndSortFindings(findings, SAMPLE_SOURCE);

  assert.equal(result.droppedCount, 1);
  assert.equal(result.findings.length, 4);
  assert.equal(result.high_risk_count, 2);
  assert.equal(result.medium_risk_count, 1);
  assert.equal(result.low_risk_count, 1);
  // Index 0 must be the HIGH-severity toxic_clause with verified exact_quote
  assert.equal(result.findings[0].risk_id, 'uncapped_liability');
  assert.equal(result.findings[1].risk_id, 'missing_kill_fee');
  assert.equal(result.findings[2].risk_id, 'no_late_interest');
  assert.equal(result.findings[3].risk_id, 'unfavorable_venue');
});
