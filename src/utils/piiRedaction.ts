export interface PiiRedactionResult {
  redactedText: string;
  redactedCount: number;
  breakdown: {
    emails: number;
    phones: number;
    ids: number;
  };
}

// Email addresses
const EMAIL_REGEX = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;

// US SSN (xxx-xx-xxxx) and EIN (xx-xxxxxxx)
const SSN_REGEX = /\b(?!000|666|9\d{2})\d{3}-\d{2}-\d{4}\b/g;
const EIN_REGEX = /\b(?:EIN[:\s#-]*)?\d{2}-\d{7}\b/gi;

// IBAN (2 letters + 2 check digits + 11 to 30 alphanumeric chars, allowing spaces every 4 chars)
const IBAN_REGEX = /\b[A-Z]{2}\d{2}(?:\s?[A-Z0-9]{4}){2,7}(?:\s?[A-Z0-9]{1,4})?\b/g;

// Labeled Bank Account / Routing numbers (e.g., "Routing Number: 021000021", "Account #: 1234567890")
const BANK_LABEL_REGEX =
  /\b((?:routing|aba|account|acct|swift|bic|iban)(?:\s*(?:number|no\.?|#|id))?[\s:]+)[A-Z0-9-]{6,24}\b/gi;

// International & US Phone numbers (requires clear phone formatting so we never redact dollar figures or section numbers)
const PHONE_REGEX =
  /(?:(?:\+\d{1,3}[\s.-]?)?\(\d{2,4}\)[\s.-]?\d{3,4}[\s.-]?\d{3,4}|\+\d{1,3}[\s.-]\d{2,4}[\s.-]\d{3,4}[\s.-]\d{3,4}|\b\d{3}[-.\s]\d{3}[-.\s]\d{4}\b)/g;

/**
 * Runs 100% locally in the browser to scrub emails, phone numbers, SSN/EIN,
 * and IBAN/bank account numbers before contract text is ever sent over the network.
 */
export function redactPiiLocally(input: string): PiiRedactionResult {
  if (!input) {
    return {
      redactedText: '',
      redactedCount: 0,
      breakdown: { emails: 0, phones: 0, ids: 0 },
    };
  }

  let emails = 0;
  let phones = 0;
  let ids = 0;

  let text = input;

  // 1. Emails
  text = text.replace(EMAIL_REGEX, () => {
    emails += 1;
    return '[REDACTED_EMAIL]';
  });

  // 2. SSNs
  text = text.replace(SSN_REGEX, () => {
    ids += 1;
    return '[REDACTED_ID]';
  });

  // 3. EINs
  text = text.replace(EIN_REGEX, () => {
    ids += 1;
    return '[REDACTED_ID]';
  });

  // 4. IBANs (require at least 15 non-space characters to avoid matching normal codes/dates)
  text = text.replace(IBAN_REGEX, (match) => {
    const compact = match.replace(/\s+/g, '');
    if (compact.length >= 15 && compact.length <= 34 && /\d{4,}/.test(compact)) {
      ids += 1;
      return '[REDACTED_ID]';
    }
    return match;
  });

  // 5. Labeled Bank / Routing / Account numbers
  text = text.replace(BANK_LABEL_REGEX, (_match, prefix: string) => {
    ids += 1;
    return `${prefix}[REDACTED_ID]`;
  });

  // 6. Phone numbers
  text = text.replace(PHONE_REGEX, (match) => {
    // Avoid double-matching already redacted placeholders
    if (match.includes('REDACTED')) return match;
    phones += 1;
    return '[REDACTED_PHONE]';
  });

  return {
    redactedText: text,
    redactedCount: emails + phones + ids,
    breakdown: { emails, phones, ids },
  };
}
