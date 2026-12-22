import test from 'node:test';
import assert from 'node:assert/strict';
import type { ContractSummary, Finding } from '../../shared/types.ts';
import {
  buildCombinedNegotiationEmail,
  buildRedlineTextDocument,
} from './exportReport.ts';

const SAMPLE_SUMMARY: ContractSummary = {
  document_type: 'Independent Contractor Agreement',
  overall_risk_score: 82,
  risk_level: 'HIGH',
  executive_summary: 'This agreement contains uncapped liability and Net-90 pay-when-paid terms.',
  high_risk_count: 2,
  medium_risk_count: 1,
  low_risk_count: 1,
};

const SAMPLE_FINDINGS: Finding[] = [
  {
    risk_id: 'uncapped_liability',
    severity: 'HIGH',
    category: 'Liability & Restrictions',
    finding_type: 'toxic_clause',
    clause_title: 'Uncapped Liability',
    section_reference: 'Section 10.2',
    exact_quote: 'Contractor shall be liable without limitation for all damages.',
    why_it_hurts: 'Exposes your personal assets far beyond project fees.',
    suggested_redline: 'Cap liability to total fees paid in the prior 12 months.',
    negotiation_email: 'Hi, can we cap liability at fees paid?',
  },
  {
    risk_id: 'pay_when_paid',
    severity: 'HIGH',
    category: 'Payment & Cash Flow',
    finding_type: 'toxic_clause',
    clause_title: 'Pay-When-Paid Net 90',
    section_reference: 'Section 4.1',
    exact_quote: 'Payment is due 90 days after Client receives funds from End Client.',
    why_it_hurts: 'Shifts client credit risk onto you.',
    suggested_redline: 'Invoices are payable within Net-15 days regardless of end-client payment.',
    negotiation_email: 'Hi, could we switch to Net-15 independent of end-client payment?',
  },
  {
    risk_id: 'no_portfolio_rights',
    severity: 'LOW',
    category: 'IP & Ownership',
    finding_type: 'missing_protection',
    clause_title: 'Portfolio Display Permission',
    section_reference: 'Not Included',
    exact_quote: '',
    why_it_hurts: 'You cannot showcase completed public work.',
    suggested_redline: 'Contractor may display non-confidential public deliverables in portfolio.',
    negotiation_email: 'Hi, can we include a portfolio right for launched public work?',
  },
];

test('buildCombinedNegotiationEmail consolidates HIGH and MEDIUM findings into one clean email', () => {
  const email = buildCombinedNegotiationEmail(SAMPLE_SUMMARY, SAMPLE_FINDINGS);
  assert.match(email, /Subject: Quick commercial tweaks on the Independent Contractor Agreement/);
  assert.match(email, /1\. Uncapped Liability \(Section 10\.2\)/);
  assert.match(email, /2\. Pay-When-Paid Net 90 \(Section 4\.1\)/);
  // LOW-severity finding is omitted when HIGH/MEDIUM findings are present to keep client email focused
  assert.doesNotMatch(email, /Portfolio Display Permission/);
});

test('buildRedlineTextDocument includes all findings, score, and commercial disclaimer', () => {
  const doc = buildRedlineTextDocument('sample.pdf', SAMPLE_SUMMARY, SAMPLE_FINDINGS);
  assert.match(doc, /Document: sample\.pdf \(Independent Contractor Agreement\)/);
  assert.match(doc, /Risk Score: 82\/100 \(HIGH\)/);
  assert.match(doc, /Not legal advice/);
  assert.match(doc, /1\. \[HIGH\] Uncapped Liability/);
  assert.match(doc, /3\. \[LOW\] Portfolio Display Permission/);
  assert.match(doc, /Type: Missing Protection/);
});
