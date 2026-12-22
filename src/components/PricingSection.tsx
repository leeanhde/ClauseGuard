import { Check, ShieldCheck } from 'lucide-react';

interface PricingSectionProps {
  onStartScan: () => void;
  onRunDemo: () => void;
}

export function PricingSection({ onStartScan, onRunDemo }: PricingSectionProps) {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <div className="max-w-2xl space-y-3 mb-10">
        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
          Pay Per Scan &middot; Zero Subscriptions
        </p>
        <h2
          id="pricing-heading"
          className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance"
        >
          Transparent One-Time Pricing. Never Pay for a Monthly Tool You Only Need Twice a Quarter.
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Start every contract with a free risk score and top finding preview. Unlock the full
          redline playbook only when a deal matters. Backed by our 14-Day 100% Money-Back
          Guarantee.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {/* Card 1: Free Preview */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-7 flex flex-col justify-between gap-6 transition-colors">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">For quick sanity checks</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">Free Preview</h3>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 font-mono tabular-nums">
                $0
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">no card required</span>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>0–100 Overall Commercial Risk Score</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Plain-English Executive Summary &amp; risk counts</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>1 full HIGH-severity finding unlocked with redline &amp; email</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Local browser PII redaction included</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={onRunDemo}
            className="w-full py-2.5 px-4 text-sm font-semibold text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
          >
            Try 1-Click Sample Scan
          </button>
        </div>

        {/* Card 2: Single Full Report */}
        <div className="bg-slate-900 dark:bg-slate-900 text-white border border-slate-900 dark:border-emerald-500/60 rounded-2xl p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-emerald-400">Most Popular &middot; Single Deal</p>
            </div>
            <h3 className="text-lg font-bold text-white">Single Full Report</h3>
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-extrabold tracking-tight text-white font-mono tabular-nums">
                $9
              </span>
              <span className="text-xs text-slate-300">USD one-time</span>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-200 pt-2 border-t border-slate-800">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Unlocks all 24-point checklist findings for 1 contract</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Verified verbatim quotes + missing safeguard detection</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Copy-ready safe redlines &amp; polite negotiation emails</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Clean printable PDF report export</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={onStartScan}
            className="w-full py-2.5 px-4 text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer"
          >
            Scan a Contract Now
          </button>
        </div>

        {/* Card 3: 3-Scan Credit Pack */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-7 flex flex-col justify-between gap-6 transition-colors">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Save 30% &middot; Active Freelancers</p>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">3-Scan Credit Pack</h3>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 font-mono tabular-nums">
                $19
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">USD one-time ($6.33/scan)</span>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Polar License Key valid for 3 full contract unlocks</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Delivered instantly via email &mdash; never expires</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Redeem across separate MSAs, SOWs, or NDAs anytime</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Full redlines, negotiation emails &amp; printable PDFs</span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            onClick={onStartScan}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white rounded-lg transition-colors cursor-pointer"
          >
            Scan &amp; Unlock with 3-Pack
          </button>
        </div>
      </div>

      {/* Guarantee & Merchant of Record Trust Line */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-emerald-400">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          14-Day 100% Money-Back Guarantee
        </span>
        <span aria-hidden="true">&middot;</span>
        <span>No recurring subscriptions or hidden auto-renewals</span>
        <span aria-hidden="true">&middot;</span>
        <span>Global checkout &amp; VAT/Sales Tax handled by Polar.sh</span>
      </div>
    </section>
  );
}
