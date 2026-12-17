export type AnalyticsEventName =
  | 'demo_sample_clicked'
  | 'document_uploaded'
  | 'scan_completed'
  | 'paywall_viewed'
  | 'checkout_opened'
  | 'report_unlocked';

export interface SafeAnalyticsProps {
  file_type?: 'pdf' | 'docx' | 'paste' | 'demo' | 'scanned_pdf';
  redacted_count?: number;
  duration_ms?: number;
  high_count?: number;
  plan_type?: 'single' | 'pack3';
  method?: 'polar_checkout' | 'license_key' | 'dev_bypass';
}

const ALLOWED_KEYS = new Set([
  'file_type',
  'redacted_count',
  'duration_ms',
  'high_count',
  'plan_type',
  'method',
]);

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string | number> }) => void;
    __clauseguardEvents?: Array<{
      event: AnalyticsEventName;
      props: Record<string, string | number>;
      timestamp: number;
    }>;
  }
}

/**
 * Lightweight, privacy-safe funnel analytics.
 * Strictly strips any unexpected fields so contract text or PII can NEVER be logged.
 */
export function trackEvent(eventName: AnalyticsEventName, props: SafeAnalyticsProps = {}): void {
  const safeProps: Record<string, string | number> = {};

  for (const [key, value] of Object.entries(props)) {
    if (ALLOWED_KEYS.has(key) && (typeof value === 'string' || typeof value === 'number')) {
      safeProps[key] = value;
    }
  }

  if (typeof window === 'undefined') return;

  // Record in-memory session funnel buffer for inspection/diagnostics without storing PII
  if (!window.__clauseguardEvents) {
    window.__clauseguardEvents = [];
  }
  window.__clauseguardEvents.push({
    event: eventName,
    props: safeProps,
    timestamp: Date.now(),
  });

  // Forward to privacy-friendly analytics provider if loaded in production
  if (typeof window.plausible === 'function') {
    window.plausible(eventName, { props: safeProps });
  }
}
