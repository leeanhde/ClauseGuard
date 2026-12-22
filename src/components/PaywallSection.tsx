import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  KeyRound,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import type {
  CheckoutApiResponse,
  Finding,
  LockedTeaser,
  Severity,
  UnlockApiResponse,
} from '../../shared/types.ts';
import { trackEvent } from '../utils/analytics.ts';

interface PaywallSectionProps {
  lockedTeasers: LockedTeaser[];
  totalFindingsCount: number;
  reportHash: string;
  encryptedReport: string;
  onUnlocked: (findings: Finding[], method: UnlockApiResponse['method']) => void;
}

const SEVERITY_BADGE: Record<Severity, string> = {
  HIGH: 'bg-red-50 text-red-800 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800/80',
  MEDIUM: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/80',
  LOW: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/80',
};

export function PaywallSection({
  lockedTeasers,
  totalFindingsCount,
  reportHash,
  encryptedReport,
  onUnlocked,
}: PaywallSectionProps) {
  const [showLicenseInput, setShowLicenseInput] = useState(false);
  const [licenseKey, setLicenseKey] = useState('');
  const [unlockLoading, setUnlockLoading] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState<'single' | 'pack3' | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [devInfoMsg, setDevInfoMsg] = useState<string | null>(null);
  const [embedCheckoutUrl, setEmbedCheckoutUrl] = useState<string | null>(null);
  const [pendingCheckoutId, setPendingCheckoutId] = useState<string | null>(null);

  useEffect(() => {
    trackEvent('paywall_viewed');
  }, [reportHash]);

  // Listen for Polar Embedded Checkout postMessage completion events
  useEffect(() => {
    if (!embedCheckoutUrl) return;
    const handleMessage = (event: MessageEvent) => {
      try {
        if (!event.origin.includes('polar.sh')) return;
        const data = event.data as { event?: string; checkout_id?: string };
        if (data?.event === 'confirmed' || data?.event === 'success') {
          const id = data.checkout_id || pendingCheckoutId;
          if (id) {
            void handleUnlockWithCheckoutId(id);
          }
        }
      } catch {
        // Ignore unrelated postMessage frames
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [embedCheckoutUrl, pendingCheckoutId]);

  const handleCheckout = async (planType: 'single' | 'pack3') => {
    setErrorMsg(null);
    setDevInfoMsg(null);
    setCheckoutLoading(planType);
    trackEvent('checkout_opened', { plan_type: planType });

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_type: planType, report_hash: reportHash }),
      });

      const data = (await res.json()) as CheckoutApiResponse & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Could not start Polar checkout.');
      }

      if (data.dev_mode) {
        setDevInfoMsg(
          data.message ||
            'Preview mode detected: Polar credentials are not configured yet. Enter TESTUNLOCK below to test instant decryption.'
        );
        setShowLicenseInput(true);
        return;
      }

      if (data.checkout_url && data.checkout_url.startsWith('https://')) {
        setPendingCheckoutId(data.checkout_id || null);
        setEmbedCheckoutUrl(data.checkout_url);
      } else {
        throw new Error('Checkout URL was not returned by Polar.');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to start checkout.');
    } finally {
      setCheckoutLoading(null);
    }
  };

  const handleUnlockWithCheckoutId = async (checkoutId: string) => {
    setErrorMsg(null);
    setUnlockLoading(true);
    try {
      const res = await fetch('/api/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          encrypted_report: encryptedReport,
          report_hash: reportHash,
          polar_checkout_id: checkoutId,
        }),
      });
      const data = (await res.json()) as UnlockApiResponse & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Payment verification failed.');
      }
      setEmbedCheckoutUrl(null);
      trackEvent('report_unlocked', { method: data.method });
      onUnlocked(data.findings, data.method);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to verify checkout.');
    } finally {
      setUnlockLoading(false);
    }
  };

  const handleRedeemKey = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = licenseKey.trim();
    if (!cleaned) {
      setErrorMsg('Please enter your 3-Scan License Key.');
      return;
    }

    setErrorMsg(null);
    setUnlockLoading(true);

    try {
      const res = await fetch('/api/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          encrypted_report: encryptedReport,
          report_hash: reportHash,
          license_key: cleaned,
        }),
      });
      const data = (await res.json()) as UnlockApiResponse & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Invalid or expired license key.');
      }
      trackEvent('report_unlocked', { method: data.method });
      onUnlocked(data.findings, data.method);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not redeem license key.');
    } finally {
      setUnlockLoading(false);
    }
  };

  if (lockedTeasers.length === 0) {
    return null;
  }

  const highLocked = lockedTeasers.filter((t) => t.severity === 'HIGH').length;
  const medLocked = lockedTeasers.filter((t) => t.severity === 'MEDIUM').length;
  const lowLocked = lockedTeasers.filter((t) => t.severity === 'LOW').length;
  const lockedBreakdown = [
    highLocked > 0 ? `${highLocked} High` : null,
    medLocked > 0 ? `${medLocked} Medium` : null,
    lowLocked > 0 ? `${lowLocked} Low` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <section
      aria-label="Locked Contract Risk Findings"
      className="no-print relative space-y-5 pt-2"
    >
      {/* Floating High-Contrast Conversion Paywall Card */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-400">
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>
                {lockedTeasers.length} Additional Risk{' '}
                {lockedTeasers.length === 1 ? 'Finding' : 'Findings'} Encrypted in Your Browser
                {lockedBreakdown ? ` (${lockedBreakdown})` : ''}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white text-balance">
              Unlock All {totalFindingsCount} Findings, Copy-Ready Redlines &amp; Negotiation Emails
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Your full report is AES-256 encrypted right now. Unlock once to reveal every
              highlighted clause, safe replacement wording, an All-in-One Client Negotiation Email,
              downloadable Redlines (.TXT), and a printable PDF report. Zero subscriptions.
            </p>
          </div>

          <div className="flex flex-col gap-3 shrink-0 w-full lg:w-auto lg:min-w-[320px]">
            <button
              type="button"
              disabled={checkoutLoading !== null}
              onClick={() => handleCheckout('single')}
              className="w-full px-5 py-3.5 text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300"
            >
              {checkoutLoading === 'single'
                ? 'Opening Polar Checkout...'
                : `Unlock All ${totalFindingsCount} Findings, Redlines & Emails — $9 One-Time`}
            </button>
            <button
              type="button"
              disabled={checkoutLoading !== null}
              onClick={() => handleCheckout('pack3')}
              className="w-full px-5 py-3 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {checkoutLoading === 'pack3'
                ? 'Opening Polar Checkout...'
                : 'Save 30%: Get 3-Scan Pack — $19 (Email License Key)'}
            </button>
          </div>
        </div>

        {/* Collapsible License Key Redemption */}
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <button
            type="button"
            onClick={() => setShowLicenseInput((prev) => !prev)}
            aria-expanded={showLicenseInput}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
            <span>Already have a 3-Scan License Key? Redeem here</span>
            {showLicenseInput ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          {showLicenseInput && (
            <form onSubmit={handleRedeemKey} className="flex flex-col sm:flex-row gap-2.5 max-w-xl">
              <label htmlFor="license-key-input" className="sr-only">
                License Key
              </label>
              <input
                id="license-key-input"
                type="text"
                value={licenseKey}
                onChange={(e) => setLicenseKey(e.target.value)}
                placeholder="Enter Polar License Key (or TESTUNLOCK in dev)"
                className="flex-1 px-3.5 py-2.5 text-sm font-mono bg-slate-950 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
              />
              <button
                type="submit"
                disabled={unlockLoading}
                className="px-5 py-2.5 text-sm font-semibold bg-white text-slate-950 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
              >
                {unlockLoading ? 'Verifying...' : 'Redeem & Unlock'}
              </button>
            </form>
          )}

          {devInfoMsg && (
            <p className="text-xs text-emerald-300 bg-emerald-950/60 border border-emerald-800/70 rounded-lg px-3.5 py-2.5">
              {devInfoMsg}
            </p>
          )}

          {errorMsg && (
            <p
              role="alert"
              className="text-xs text-red-200 bg-red-950/70 border border-red-800 rounded-lg px-3.5 py-2.5"
            >
              {errorMsg}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400 pt-1">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Secured by Polar.sh
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>14-Day 100% Money-Back Guarantee</span>
            <span aria-hidden="true">&middot;</span>
            <span>Instant PDF Export</span>
          </div>
        </div>
      </div>

      {/* Blurred Teaser Cards — Zero Locked Finding Text Sent From Backend */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="locked-teasers-grid">
        {lockedTeasers.map((teaser, idx) => (
          <div
            key={`${teaser.category}-${teaser.severity}-${idx}`}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 select-none"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center px-2 py-0.5 font-semibold border rounded-md ${
                    SEVERITY_BADGE[teaser.severity]
                  }`}
                >
                  {teaser.severity} Severity
                </span>
                <span className="inline-flex items-center px-2 py-0.5 font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-md">
                  {teaser.finding_type === 'missing_protection'
                    ? 'Missing Protection'
                    : 'Toxic Clause'}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-slate-400 dark:text-slate-500 font-medium">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                Locked
              </span>
            </div>

            <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Finding #{idx + 2} &middot; {teaser.category}
            </div>

            {/* Intentionally synthetic blurred structural placeholders — real text is encrypted */}
            <div className="space-y-2 blur-[5px] opacity-60 pointer-events-none" aria-hidden="true">
              <div className="h-3.5 bg-slate-200 dark:bg-slate-700 rounded w-11/12" />
              <div className="h-3.5 bg-slate-200 dark:bg-slate-700 rounded w-9/12" />
              <div className="h-12 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg w-full mt-2" />
            </div>
          </div>
        ))}
      </div>

      {/* Polar Embedded Checkout Overlay Modal */}
      {embedCheckoutUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Polar Secure Checkout"
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 w-full max-w-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Complete One-Time Checkout via Polar.sh
              </div>
              <button
                type="button"
                onClick={() => setEmbedCheckoutUrl(null)}
                aria-label="Close checkout overlay"
                className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <iframe
              src={embedCheckoutUrl}
              title="Polar Checkout"
              className="w-full h-[640px] border-0 bg-white"
            />
            {pendingCheckoutId && (
              <div className="px-5 py-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-600 dark:text-slate-400">
                  Finished paying? Click verify to decrypt your report immediately.
                </span>
                <button
                  type="button"
                  onClick={() => handleUnlockWithCheckoutId(pendingCheckoutId)}
                  disabled={unlockLoading}
                  className="px-4 py-2 text-xs font-semibold bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer"
                >
                  {unlockLoading ? 'Verifying...' : 'Verify Payment & Unlock'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
