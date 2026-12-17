import type { Finding, Severity } from '../shared/types.ts';

const SEVERITY_RANK: Record<Severity, number> = {
  HIGH: 0,
  MEDIUM: 1,
  LOW: 2,
};

/**
 * Normalizes document text or quotes for resilient fuzzy comparison:
 * - lowercases
 * - removes hyphenated line breaks (`-\n` / `-\r\n`)
 * - normalizes curly/smart quotes and dashes
 * - strips extra punctuation
 * - collapses whitespace
 */
export function normalizeText(input: string): string {
  return input
    .replace(/-\r?\n\s*/g, '')
    .replace(/[\u2018\u2019\u201A\u201B]/g, "'")
    .replace(/[\u201C\u201D\u201E\u201F]/g, '"')
    .replace(/[\u2013\u2014]/g, ' ')
    .toLowerCase()
    .replace(/[^a-z0-9$\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Verifies a toxic_clause exact_quote against the extracted source text.
 * Passes if the normalized quote is a direct substring OR achieves >= 85%
 * token-overlap similarity against a sliding window of the source text.
 */
export function isQuoteVerified(exactQuote: string | null | undefined, sourceText: string): boolean {
  if (!exactQuote || typeof exactQuote !== 'string') {
    return false;
  }

  const normQuote = normalizeText(exactQuote);
  const normSource = normalizeText(sourceText);

  if (!normQuote || !normSource) {
    return false;
  }

  // Fast path: direct normalized substring match
  if (normSource.includes(normQuote)) {
    return true;
  }

  const quoteTokens = normQuote.split(' ').filter(Boolean);
  const sourceTokens = normSource.split(' ').filter(Boolean);

  if (quoteTokens.length === 0 || sourceTokens.length === 0) {
    return false;
  }

  // Build frequency map of quote tokens
  const quoteFreq = new Map<string, number>();
  for (const tok of quoteTokens) {
    quoteFreq.set(tok, (quoteFreq.get(tok) ?? 0) + 1);
  }

  // Sliding window of slightly generous width (+20% or +3 tokens) to absorb minor PDF extraction artifacts
  const windowSize = Math.min(
    sourceTokens.length,
    Math.max(quoteTokens.length, Math.ceil(quoteTokens.length * 1.2) + 2)
  );

  let bestOverlap = 0;
  const windowFreq = new Map<string, number>();
  let matchedCount = 0;

  const addToken = (tok: string) => {
    const prev = windowFreq.get(tok) ?? 0;
    const target = quoteFreq.get(tok) ?? 0;
    if (prev < target) {
      matchedCount += 1;
    }
    windowFreq.set(tok, prev + 1);
  };

  const removeToken = (tok: string) => {
    const prev = windowFreq.get(tok) ?? 0;
    if (prev <= 0) return;
    const target = quoteFreq.get(tok) ?? 0;
    if (prev <= target) {
      matchedCount -= 1;
    }
    if (prev === 1) {
      windowFreq.delete(tok);
    } else {
      windowFreq.set(tok, prev - 1);
    }
  };

  for (let i = 0; i < windowSize; i++) {
    addToken(sourceTokens[i]);
  }
  bestOverlap = matchedCount / quoteTokens.length;
  if (bestOverlap >= 0.85) {
    return true;
  }

  for (let i = windowSize; i < sourceTokens.length; i++) {
    addToken(sourceTokens[i]);
    removeToken(sourceTokens[i - windowSize]);
    const ratio = matchedCount / quoteTokens.length;
    if (ratio > bestOverlap) {
      bestOverlap = ratio;
      if (bestOverlap >= 0.85) {
        return true;
      }
    }
  }

  return bestOverlap >= 0.85;
}

export interface FilteredFindingsResult {
  findings: Finding[];
  droppedCount: number;
  high_risk_count: number;
  medium_risk_count: number;
  low_risk_count: number;
}

/**
 * Applies the Normalized Fuzzy Hallucination Filter:
 * - Only verifies findings where finding_type === 'toxic_clause' when plain sourceText is available.
 * - NEVER drops missing_protection items where exact_quote is null.
 * - Sorts strictly HIGH -> MEDIUM -> LOW, ensuring index 0 is a HIGH-severity toxic_clause with exact_quote when present.
 * - Recalculates severity counts.
 */
export function filterAndSortFindings(
  rawFindings: Finding[],
  sourceText: string | null
): FilteredFindingsResult {
  const verified: Finding[] = [];
  let droppedCount = 0;
  const hasPlainText = typeof sourceText === 'string' && sourceText.trim().length > 0;

  for (const item of rawFindings) {
    if (!item || typeof item !== 'object') continue;

    if (item.finding_type === 'missing_protection') {
      verified.push({
        ...item,
        exact_quote: null,
      });
      continue;
    }

    // toxic_clause verification when plain text is available
    if (hasPlainText) {
      if (isQuoteVerified(item.exact_quote, sourceText)) {
        verified.push(item);
      } else {
        droppedCount += 1;
      }
    } else {
      // Scanned PDF multimodal path (no client-extracted plain text)
      verified.push(item);
    }
  }

  // Sort strictly HIGH -> MEDIUM -> LOW.
  // Within the same severity, keep toxic_clause with exact_quote ahead of missing_protection
  // so index 0 is the single most impactful quoted toxic_clause for the Free Preview.
  verified.sort((a, b) => {
    const sevDiff = (SEVERITY_RANK[a.severity] ?? 3) - (SEVERITY_RANK[b.severity] ?? 3);
    if (sevDiff !== 0) return sevDiff;

    const aQuotedToxic = a.finding_type === 'toxic_clause' && Boolean(a.exact_quote) ? 0 : 1;
    const bQuotedToxic = b.finding_type === 'toxic_clause' && Boolean(b.exact_quote) ? 0 : 1;
    return aQuotedToxic - bQuotedToxic;
  });

  let high_risk_count = 0;
  let medium_risk_count = 0;
  let low_risk_count = 0;

  for (const f of verified) {
    if (f.severity === 'HIGH') high_risk_count += 1;
    else if (f.severity === 'MEDIUM') medium_risk_count += 1;
    else low_risk_count += 1;
  }

  return {
    findings: verified,
    droppedCount,
    high_risk_count,
    medium_risk_count,
    low_risk_count,
  };
}
