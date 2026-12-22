import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type {
  Finding,
  ScanApiResponse,
  StoredScanRecord,
  UnlockApiResponse,
} from '../../shared/types.ts';
import { ContractScanner, type ScanRequestPayload } from '../components/ContractScanner.tsx';
import { ResultsDashboard } from '../components/ResultsDashboard.tsx';
import { PricingSection } from '../components/PricingSection.tsx';
import { clearActiveScan, loadActiveScan, saveActiveScan } from '../utils/storage.ts';
import { trackEvent } from '../utils/analytics.ts';

interface HomePageProps {
  demoTriggerNonce: number;
}

const CHECKLIST_PILLARS = [
  {
    number: '01.',
    title: 'Payment & Cash Flow',
    summary:
      'Catches Net-60/90 cycles, pay-when-paid client contingencies, missing kill fees, unilateral holdbacks, subjective acceptance criteria, and absent late-fee protections.',
  },
  {
    number: '02.',
    title: 'IP & Ownership',
    summary:
      'Flags background IP grabs over your pre-existing code or templates, IP transfers before final payment clears, overly broad work-for-hire, and total portfolio bans.',
  },
  {
    number: '03.',
    title: 'Scope & Termination',
    summary:
      'Spots unlimited revision traps, missing written change-order rules, 24-hour termination without kill fees, asymmetric exit rights, and silent auto-renewal locks.',
  },
  {
    number: '04.',
    title: 'Liability & Restrictions',
    summary:
      'Highlights uncapped financial liability, one-sided indemnity clauses, overbroad multi-year non-competes, aggressive non-solicits, exclusivity traps, and distant court venues.',
  },
];

export function HomePage({ demoTriggerNonce }: HomePageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeScan, setActiveScan] = useState<StoredScanRecord | null>(() => loadActiveScan());
  const [isScanning, setIsScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [demoPrefillNonce, setDemoPrefillNonce] = useState(0);
  const lastDemoNonceRef = useRef(demoTriggerNonce);

  useEffect(() => {
    document.title = 'ClauseGuard — Commercial Risk & Deal-Terms Scanner for Freelancers';
  }, []);

  const executeScan = useCallback(async (payload: ScanRequestPayload) => {
    setIsScanning(true);
    setScanError(null);
    const startedAt = performance.now();

    try {
      let res: Response;
      if (payload.rawPdfFile) {
        const formData = new FormData();
        formData.append('file', payload.rawPdfFile);
        formData.append('scannedPdfConsent', 'true');
        if (payload.turnstileToken) {
          formData.append('turnstileToken', payload.turnstileToken);
        }
        if (payload.botChallengeToken) {
          formData.append('botChallengeToken', payload.botChallengeToken);
        }
        if (payload.botChallengeSolution) {
          formData.append('botChallengeSolution', payload.botChallengeSolution);
        }
        if (payload.website) {
          formData.append('website', payload.website);
        }
        res = await fetch('/api/scan', {
          method: 'POST',
          body: formData,
        });
      } else {
        res = await fetch('/api/scan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: payload.text,
            turnstileToken: payload.turnstileToken,
            botChallengeToken: payload.botChallengeToken,
            botChallengeSolution: payload.botChallengeSolution,
            website: payload.website,
          }),
        });
      }

      const data = (await res.json()) as ScanApiResponse & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Contract scan failed. Please try again.');
      }

      const durationMs = Math.round(performance.now() - startedAt);
      trackEvent('scan_completed', {
        duration_ms: durationMs,
        high_count: data.contract_summary?.high_risk_count ?? 0,
      });

      const saved = saveActiveScan({
        scan: data,
        unlockedFindings: null,
        sourceLabel: payload.sourceLabel,
        redactedCount: payload.redactedCount,
      });
      setActiveScan(saved);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setScanError(err instanceof Error ? err.message : 'Unable to scan contract right now.');
    } finally {
      setIsScanning(false);
    }
  }, []);

  const runOneClickDemo = useCallback(() => {
    trackEvent('demo_sample_clicked');
    clearActiveScan();
    setActiveScan(null);
    setScanError(null);
    setDemoPrefillNonce((n) => n + 1);
    requestAnimationFrame(() => {
      document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' });
    });
  }, []);

  // Respond to navbar "Try 1-Click Demo" button clicks
  useEffect(() => {
    if (demoTriggerNonce !== lastDemoNonceRef.current) {
      lastDemoNonceRef.current = demoTriggerNonce;
      runOneClickDemo();
    }
  }, [demoTriggerNonce, runOneClickDemo]);

  // Support /?demo=1 deep-link from other pages without auto-calling /api/scan
  useEffect(() => {
    if (searchParams.get('demo') === '1') {
      const next = new URLSearchParams(searchParams);
      next.delete('demo');
      setSearchParams(next, { replace: true });
      runOneClickDemo();
    }
  }, [searchParams, setSearchParams, runOneClickDemo]);

  // Support Polar Checkout redirect verification /?checkout_id=...
  useEffect(() => {
    const checkoutId = searchParams.get('checkout_id');
    if (!checkoutId || !activeScan || activeScan.unlockedFindings) return;

    const verifyRedirectCheckout = async () => {
      try {
        const res = await fetch('/api/unlock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            encrypted_report: activeScan.scan.encrypted_report,
            report_hash: activeScan.scan.report_hash,
            polar_checkout_id: checkoutId,
          }),
        });
        if (!res.ok) return;
        const data = (await res.json()) as UnlockApiResponse;
        const updated = saveActiveScan({
          scan: activeScan.scan,
          unlockedFindings: data.findings,
          sourceLabel: activeScan.sourceLabel,
          redactedCount: activeScan.redactedCount,
        });
        setActiveScan(updated);
        trackEvent('report_unlocked', { method: data.method });

        const next = new URLSearchParams(searchParams);
        next.delete('checkout_id');
        setSearchParams(next, { replace: true });
      } catch {
        // Leave locked if checkout wasn't confirmed yet
      }
    };

    void verifyRedirectCheckout();
  }, [searchParams, setSearchParams, activeScan]);

  const handleReset = () => {
    clearActiveScan();
    setActiveScan(null);
    setScanError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnlocked = (findings: Finding[], _method: UnlockApiResponse['method']) => {
    if (!activeScan) return;
    const updated = saveActiveScan({
      scan: activeScan.scan,
      unlockedFindings: findings,
      sourceLabel: activeScan.sourceLabel,
      redactedCount: activeScan.redactedCount,
    });
    setActiveScan(updated);
  };

  const scrollToScanner = () => {
    const el = document.getElementById('scanner');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (activeScan) {
    return (
      <main>
        <ResultsDashboard
          record={activeScan}
          onReset={handleReset}
          onUnlocked={handleUnlocked}
        />
      </main>
    );
  }

  return (
    <main>
      {/* Hero Section (Above the Fold) */}
      <section className="pt-8 sm:pt-10 pb-10 px-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 transition-colors">
        <div className="max-w-5xl mx-auto text-center space-y-3.5 mb-6">
          <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            Commercial Risk &amp; Deal-Terms Scanner for Freelancers &amp; Independent Contractors
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.08] max-w-3xl mx-auto text-balance">
            Spot Freelance Contract Traps Before You Sign.
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Scan any Independent Contractor Agreement, MSA, or SOW (.PDF or .DOCX) in 30 seconds
            for payment traps, IP grabs, and uncapped liability. Pay per scan &mdash; zero
            subscriptions.
          </p>
        </div>

        <ContractScanner
          isScanning={isScanning}
          scanError={scanError}
          demoPrefillNonce={demoPrefillNonce}
          onScanSubmit={executeScan}
        />
      </section>

      {/* 24-Point Commercial Risk Checklist Overview */}
      <section
        aria-labelledby="checklist-heading"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-b border-slate-200 dark:border-slate-800"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              24 Commercial Risk Checkpoints &middot; Verbatim Quote Verification
            </p>
            <h2
              id="checklist-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance"
            >
              Built Specifically for How Independent Contractors Actually Lose Money.
            </h2>
          </div>

          <Link
            to="/clauses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 whitespace-nowrap"
          >
            <span>Browse All 24 Clause Guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CHECKLIST_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-2.5 transition-colors"
            >
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50">
                <span className="font-mono text-emerald-700 dark:text-emerald-400 mr-2">
                  {pillar.number}
                </span>{' '}
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {pillar.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Card Pricing Section */}
      <PricingSection onStartScan={scrollToScanner} onRunDemo={runOneClickDemo} />
    </main>
  );
}
