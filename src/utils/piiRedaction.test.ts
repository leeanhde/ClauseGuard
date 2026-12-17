import test from 'node:test';
import assert from 'node:assert/strict';
import { redactPiiLocally } from './piiRedaction';
import { SAMPLE_TRAP_CONTRACT } from '../data/sampleContract';

test('redacts emails, phone numbers, SSN, EIN, IBAN, and bank numbers locally', () => {
  const input = [
    'Client Contact: jane.doe@acme-corp.io or +1 (415) 555-0199.',
    'Contractor SSN: 123-45-6789 and EIN: 98-7654321.',
    'Wire IBAN: DE89 3704 0044 0532 0130 00, Routing Number: 021000021.',
    'Fee is $8,500 USD payable within 90 days on December 1, 2026.',
  ].join('\n');

  const res = redactPiiLocally(input);

  assert.equal(res.breakdown.emails, 1);
  assert.equal(res.breakdown.phones, 1);
  assert.equal(res.breakdown.ids, 4);
  assert.equal(res.redactedCount, 6);
  assert.ok(res.redactedText.includes('[REDACTED_EMAIL]'));
  assert.ok(res.redactedText.includes('[REDACTED_PHONE]'));
  assert.ok(!res.redactedText.includes('jane.doe@acme-corp.io'));
  assert.ok(!res.redactedText.includes('123-45-6789'));
  assert.ok(!res.redactedText.includes('DE89 3704'));
  assert.ok(!res.redactedText.includes('021000021'));
  // Ensure legitimate contract numbers remain untouched
  assert.ok(res.redactedText.includes('$8,500 USD'));
  assert.ok(res.redactedText.includes('December 1, 2026'));
});

test('redacts email inside the verbatim Sample Trap Contract', () => {
  const res = redactPiiLocally(SAMPLE_TRAP_CONTRACT);
  assert.equal(res.redactedCount, 1);
  assert.equal(res.breakdown.emails, 1);
  assert.ok(res.redactedText.includes('[REDACTED_EMAIL]'));
  assert.ok(!res.redactedText.includes('billing@apexdigital.example'));
});
