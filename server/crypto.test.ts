import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { computeReportHash, decryptFindings, encryptFindings } from './crypto';
import { claimCheckoutForReport } from './polar';
import type { Finding } from '../shared/types';

const TEST_HEX_KEY = crypto.randomBytes(32).toString('hex');

const SAMPLE_FINDINGS: Finding[] = [
  {
    risk_id: 'pay_when_paid',
    finding_type: 'toxic_clause',
    category: 'Payment & Cash Flow',
    severity: 'HIGH',
    clause_title: 'Pay-When-Paid & Net-90 Payment Delay',
    section_reference: 'Section 2',
    exact_quote: "Invoices are payable within ninety (90) days following Client's receipt of payment",
    why_it_hurts: 'You might never get paid if the client fails to collect from their end customer.',
    suggested_redline: 'Invoices are due within Net 15 days of receipt regardless of third-party payment.',
    negotiation_email: 'Hi, could we switch to standard Net 15 terms?',
  },
];

test('AES-256-GCM encryptFindings and decryptFindings round-trip cleanly with SHA-256 verification', () => {
  const { encrypted_report, report_hash } = encryptFindings(SAMPLE_FINDINGS, TEST_HEX_KEY);

  assert.equal(report_hash, computeReportHash(SAMPLE_FINDINGS));
  assert.equal(report_hash.length, 64);
  assert.ok(!encrypted_report.includes('Pay-When-Paid'));

  const decrypted = decryptFindings(encrypted_report, report_hash, TEST_HEX_KEY);
  assert.deepEqual(decrypted, SAMPLE_FINDINGS);
});

test('decryptFindings rejects tampered ciphertext or mismatched report_hash', () => {
  const { encrypted_report, report_hash } = encryptFindings(SAMPLE_FINDINGS, TEST_HEX_KEY);

  const wrongHash = '0'.repeat(64);
  assert.throws(() => decryptFindings(encrypted_report, wrongHash, TEST_HEX_KEY), /hash mismatch/i);

  const tampered = encrypted_report.slice(0, -4) + 'AAAA';
  assert.throws(() => decryptFindings(tampered, report_hash, TEST_HEX_KEY));
});

test('claimCheckoutForReport blocks replay across different report hashes', async () => {
  const checkoutId = `chk_test_${Date.now()}`;
  const hashA = 'a'.repeat(64);
  const hashB = 'b'.repeat(64);

  const first = await claimCheckoutForReport(checkoutId, hashA);
  assert.equal(first.allowed, true);

  // Re-verifying same report hash is idempotent
  const same = await claimCheckoutForReport(checkoutId, hashA);
  assert.equal(same.allowed, true);

  // Replaying same checkout ID for a different contract report is blocked
  const replay = await claimCheckoutForReport(checkoutId, hashB);
  assert.equal(replay.allowed, false);
});
