/** Token accounting for model calls (A4 cost measurement). Holds counts only, never content. */

export interface UsageTotals {
  calls: number;
  inputTokens: number;
  /** Output tokens including thinking tokens, since both are billed as output. */
  outputTokens: number;
}

export interface RawUsage {
  total_input_tokens?: number;
  total_output_tokens?: number;
  total_thought_tokens?: number;
}

export class UsageMeter {
  private t: UsageTotals = { calls: 0, inputTokens: 0, outputTokens: 0 };

  record(usage: RawUsage | undefined): void {
    this.t.calls += 1;
    this.t.inputTokens += usage?.total_input_tokens ?? 0;
    this.t.outputTokens += (usage?.total_output_tokens ?? 0) + (usage?.total_thought_tokens ?? 0);
  }

  totals(): UsageTotals {
    return { ...this.t };
  }
}

export interface Pricing {
  inputPerM: number;
  outputPerM: number;
}

/**
 * Reads prices (USD per 1M tokens) from GEMINI_PRICE_INPUT_PER_M / GEMINI_PRICE_OUTPUT_PER_M.
 * Prices are not hard-coded because they change; copy them from the Gemini pricing page.
 */
export function pricingFromEnv(): Pricing | null {
  const inputPerM = Number.parseFloat(process.env.GEMINI_PRICE_INPUT_PER_M || '');
  const outputPerM = Number.parseFloat(process.env.GEMINI_PRICE_OUTPUT_PER_M || '');
  if (!Number.isFinite(inputPerM) || !Number.isFinite(outputPerM)) return null;
  return { inputPerM, outputPerM };
}

export function estimateCostUsd(totals: UsageTotals, pricing: Pricing | null): number | null {
  if (!pricing) return null;
  const cost = (totals.inputTokens * pricing.inputPerM + totals.outputTokens * pricing.outputPerM) / 1_000_000;
  return Math.round(cost * 1_000_000) / 1_000_000;
}
