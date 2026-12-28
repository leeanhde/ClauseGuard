import crypto from 'node:crypto';

export interface BotChallenge {
  token: string;
  nonce: string;
  difficulty: number;
  expiresAt: number;
}

export interface BotProofSubmission {
  token: string;
  solution: string;
}

export interface SanitizedErrorResponse {
  status: number;
  error: string;
  logLevel: 'warn' | 'error';
  internalReason: string;
}

const DEFAULT_DIFFICULTY_BITS = 14; // ~16k SHA-256 hashes (~60-150ms in browser, costly for spam bots)
const CHALLENGE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const MAX_TRACKED_NONCES = 10_000;

let fallbackSigningKey: Buffer | null = null;

function getSigningKey(): Buffer {
  const configured = process.env.REPORT_ENCRYPTION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return crypto.createHash('sha256').update(`botguard:${configured}`, 'utf8').digest();
  }
  if (!fallbackSigningKey) {
    fallbackSigningKey = crypto.randomBytes(32);
  }
  return fallbackSigningKey;
}

export function hasLeadingZeroBits(digest: Buffer, difficultyBits: number): boolean {
  let remaining = difficultyBits;
  for (let i = 0; i < digest.length && remaining > 0; i++) {
    const byte = digest[i];
    if (remaining >= 8) {
      if (byte !== 0) return false;
      remaining -= 8;
    } else {
      const mask = 0xff << (8 - remaining);
      return (byte & mask) === 0;
    }
  }
  return true;
}

export function solveProofOfWork(nonce: string, difficultyBits: number): string {
  let counter = 0;
  while (counter < 10_000_000) {
    const candidate = counter.toString(36);
    const digest = crypto.createHash('sha256').update(`${nonce}:${candidate}`, 'utf8').digest();
    if (hasLeadingZeroBits(digest, difficultyBits)) {
      return candidate;
    }
    counter += 1;
  }
  throw new Error('Unable to solve proof-of-work challenge within limit.');
}

export class BotChallengeGuard {
  private readonly usedNonces = new Map<string, number>();
  private readonly difficultyBits: number;
  private readonly ttlMs: number;
  private readonly signingKeyOverride?: Buffer;

  constructor(options?: { difficultyBits?: number; ttlMs?: number; signingKey?: Buffer }) {
    this.difficultyBits = options?.difficultyBits ?? DEFAULT_DIFFICULTY_BITS;
    this.ttlMs = options?.ttlMs ?? CHALLENGE_TTL_MS;
    this.signingKeyOverride = options?.signingKey;
  }

  private getKey(): Buffer {
    return this.signingKeyOverride ?? getSigningKey();
  }

  issue(now = Date.now()): BotChallenge {
    const nonce = crypto.randomBytes(16).toString('hex');
    const expiresAt = now + this.ttlMs;
    const payload = `${nonce}.${this.difficultyBits}.${expiresAt}`;
    const sig = crypto
      .createHmac('sha256', this.getKey())
      .update(payload, 'utf8')
      .digest('base64url');
    const token = `${Buffer.from(payload, 'utf8').toString('base64url')}.${sig}`;
    return {
      token,
      nonce,
      difficulty: this.difficultyBits,
      expiresAt,
    };
  }

  verify(
    submission: Partial<BotProofSubmission> | undefined,
    now = Date.now()
  ): { valid: boolean; reason?: string } {
    const token = typeof submission?.token === 'string' ? submission.token.trim() : '';
    const solution = typeof submission?.solution === 'string' ? submission.solution.trim() : '';

    if (!token || !solution || solution.length > 64) {
      return {
        valid: false,
        reason: 'Please complete the human verification check before scanning.',
      };
    }

    const parts = token.split('.');
    if (parts.length !== 2) {
      return { valid: false, reason: 'Invalid verification token. Please verify again.' };
    }

    const [encodedPayload, providedSig] = parts;
    let payload: string;
    try {
      payload = Buffer.from(encodedPayload, 'base64url').toString('utf8');
    } catch {
      return { valid: false, reason: 'Invalid verification token. Please verify again.' };
    }

    const expectedSig = crypto
      .createHmac('sha256', this.getKey())
      .update(payload, 'utf8')
      .digest('base64url');

    const providedBuf = Buffer.from(providedSig, 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (
      providedBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(providedBuf, expectedBuf)
    ) {
      return { valid: false, reason: 'Verification signature invalid. Please verify again.' };
    }

    const payloadParts = payload.split('.');
    if (payloadParts.length !== 3) {
      return { valid: false, reason: 'Malformed verification challenge. Please verify again.' };
    }

    const [nonce, diffRaw, expiresRaw] = payloadParts;
    const difficulty = Number.parseInt(diffRaw, 10);
    const expiresAt = Number.parseInt(expiresRaw, 10);

    if (!nonce || !Number.isFinite(difficulty) || !Number.isFinite(expiresAt)) {
      return { valid: false, reason: 'Malformed verification challenge. Please verify again.' };
    }

    if (now > expiresAt) {
      return {
        valid: false,
        reason: 'Verification expired. Please click the human check again before scanning.',
      };
    }

    this.pruneExpired(now);
    if (this.usedNonces.has(nonce)) {
      return {
        valid: false,
        reason: 'Verification token was already used. Please verify again to run a new scan.',
      };
    }

    const digest = crypto.createHash('sha256').update(`${nonce}:${solution}`, 'utf8').digest();
    if (!hasLeadingZeroBits(digest, difficulty)) {
      return {
        valid: false,
        reason: 'Human verification check failed. Please retry.',
      };
    }

    this.usedNonces.set(nonce, expiresAt);
    if (this.usedNonces.size > MAX_TRACKED_NONCES) {
      const oldestKey = this.usedNonces.keys().next().value;
      if (oldestKey) this.usedNonces.delete(oldestKey);
    }

    return { valid: true };
  }

  private pruneExpired(now: number): void {
    for (const [nonce, exp] of this.usedNonces.entries()) {
      if (exp <= now) {
        this.usedNonces.delete(nonce);
      }
    }
  }
}

/**
 * Maps internal / upstream scan failures to safe, user-friendly HTTP responses
 * without ever exposing API keys, provider billing details, or internal secrets.
 */
export function sanitizeScanError(err: unknown): SanitizedErrorResponse {
  const rawMessage = err instanceof Error ? err.message : String(err ?? '');
  const lower = rawMessage.toLowerCase();

  if (err instanceof Error && err.name === 'ScanOutputTruncatedError') {
    return {
      status: 502,
      error:
        'This contract is too long to analyze in one pass. Please split it into smaller sections (for example, payment and IP clauses separately) and scan each part.',
      logLevel: 'warn',
      internalReason: `Model output truncated after retry: ${rawMessage.slice(0, 200)}`,
    };
  }

  if (
    rawMessage.includes('GEMINI_API_KEY') ||
    rawMessage.includes('402') ||
    lower.includes('prepayment credits') ||
    lower.includes('payment_required') ||
    rawMessage.includes('401') ||
    rawMessage.includes('403') ||
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('UNAUTHENTICATED') ||
    lower.includes('access_token_type_unsupported')
  ) {
    return {
      status: 503,
      error:
        'Our contract scanner is temporarily unavailable due to maintenance. Please try again in a few minutes.',
      logLevel: 'warn',
      internalReason: `Upstream provider config/auth/billing error: ${rawMessage.slice(0, 200)}`,
    };
  }

  if (rawMessage.includes('429') || rawMessage.includes('RESOURCE_EXHAUSTED') || lower.includes('quota')) {
    return {
      status: 429,
      error:
        'Our scanner is currently experiencing high demand. Please wait a moment and try again.',
      logLevel: 'warn',
      internalReason: `Upstream rate/quota limit: ${rawMessage.slice(0, 200)}`,
    };
  }

  return {
    status: 500,
    error: "We couldn't complete your contract scan right now. Please try again in a moment.",
    logLevel: 'error',
    internalReason: rawMessage.slice(0, 300) || 'Unknown scan error',
  };
}

/**
 * Sanitizes checkout / unlock errors so internal provider tokens or raw upstream payloads never leak.
 */
export function sanitizePaymentError(err: unknown, fallbackMessage: string): string {
  const raw = err instanceof Error ? err.message : '';
  const lower = raw.toLowerCase();

  // Preserve safe, explicitly authored user-facing payment validation messages
  const safeUserMessages = [
    'already redeemed for a different contract report',
    'does not match this contract report',
    'not succeeded',
    'confirm your checkout id',
    'remaining scan credits',
    'invalid or has no remaining',
    'tampered',
    'integrity check failed',
  ];

  if (safeUserMessages.some((phrase) => lower.includes(phrase))) {
    return raw;
  }

  // Never leak POLAR_ACCESS_TOKEN, product env vars, or raw provider JSON
  return fallbackMessage;
}
