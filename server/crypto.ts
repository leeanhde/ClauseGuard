import crypto from 'node:crypto';
import type { Finding } from '../shared/types.ts';

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;

let ephemeralDevKey: Buffer | null = null;

function resolveSecretKey(overrideHexKey?: string): Buffer {
  const configured = (overrideHexKey ?? process.env.REPORT_SECRET_KEY ?? '').trim();
  if (/^[0-9a-fA-F]{64}$/.test(configured)) {
    return Buffer.from(configured, 'hex');
  }

  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      'REPORT_SECRET_KEY must be configured as a 64-character hex string in production.'
    );
  }

  if (!ephemeralDevKey) {
    ephemeralDevKey = crypto.randomBytes(32);
  }
  return ephemeralDevKey;
}

export function computeReportHash(findings: Finding[]): string {
  const serialized = JSON.stringify(findings);
  return crypto.createHash('sha256').update(serialized, 'utf8').digest('hex');
}

export function encryptFindings(
  findings: Finding[],
  overrideHexKey?: string
): { encrypted_report: string; report_hash: string } {
  const serialized = JSON.stringify(findings);
  const report_hash = crypto.createHash('sha256').update(serialized, 'utf8').digest('hex');
  const key = resolveSecretKey(overrideHexKey);
  const iv = crypto.randomBytes(IV_LENGTH);

  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([cipher.update(serialized, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  const encrypted_report = [
    iv.toString('base64url'),
    authTag.toString('base64url'),
    encrypted.toString('base64url'),
  ].join('.');

  return { encrypted_report, report_hash };
}

export function decryptFindings(
  encryptedReport: string,
  expectedHash: string,
  overrideHexKey?: string
): Finding[] {
  if (!encryptedReport || typeof encryptedReport !== 'string') {
    throw new Error('Missing or invalid encrypted_report payload.');
  }
  if (!expectedHash || !/^[0-9a-f]{64}$/i.test(expectedHash)) {
    throw new Error('Invalid report_hash format.');
  }

  const parts = encryptedReport.split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed encrypted_report structure.');
  }

  const [ivB64, tagB64, cipherB64] = parts;
  const iv = Buffer.from(ivB64, 'base64url');
  const authTag = Buffer.from(tagB64, 'base64url');
  const ciphertext = Buffer.from(cipherB64, 'base64url');

  if (iv.length !== IV_LENGTH || authTag.length !== 16 || ciphertext.length === 0) {
    throw new Error('Invalid encrypted_report parameters.');
  }

  const key = resolveSecretKey(overrideHexKey);
  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
  decipher.setAuthTag(authTag);

  const decryptedBuffer = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  const serialized = decryptedBuffer.toString('utf8');

  const computedHash = crypto.createHash('sha256').update(serialized, 'utf8').digest('hex');
  const computedBuf = Buffer.from(computedHash, 'hex');
  const expectedBuf = Buffer.from(expectedHash.toLowerCase(), 'hex');

  if (
    computedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(computedBuf, expectedBuf)
  ) {
    throw new Error('Report integrity check failed: hash mismatch.');
  }

  const parsed = JSON.parse(serialized);
  if (!Array.isArray(parsed)) {
    throw new Error('Decrypted report payload is not a valid findings list.');
  }

  return parsed as Finding[];
}
