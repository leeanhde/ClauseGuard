import type { StoredScanRecord } from '../../shared/types.ts';

const STORAGE_KEY = 'clauseguard_active_scan_v1';
const TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

export function saveActiveScan(
  record: Omit<StoredScanRecord, 'scannedAt' | 'expiresAt'>
): StoredScanRecord {
  const now = Date.now();
  const fullRecord: StoredScanRecord = {
    ...record,
    scannedAt: now,
    expiresAt: now + TTL_MS,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fullRecord));
  } catch {
    // Ignore storage quota errors cleanly
  }
  return fullRecord;
}

export function loadActiveScan(): StoredScanRecord | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredScanRecord;
    if (!parsed || typeof parsed.expiresAt !== 'number' || Date.now() > parsed.expiresAt) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    if (!parsed.scan || typeof parsed.scan.report_hash !== 'string') {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearActiveScan(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
