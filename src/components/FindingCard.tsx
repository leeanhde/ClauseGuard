import { AlertTriangle, FileSearch, Mail, PenLine } from 'lucide-react';
import type { Finding, Severity } from '../../shared/types.ts';
import { CopyButton } from './CopyButton.tsx';

interface FindingCardProps {
  finding: Finding;
  index: number;
  isFreePreview?: boolean;
}

const SEVERITY_BADGE: Record<Severity, string> = {
  HIGH: 'bg-red-50 text-red-800 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800/80',
  MEDIUM: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/80',
  LOW: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/80',
};

const SEVERITY_LABEL: Record<Severity, string> = {
  HIGH: 'High Severity',
  MEDIUM: 'Medium Severity',
  LOW: 'Low Severity',
};

export function FindingCard({ finding, index, isFreePreview = false }: FindingCardProps) {
  const isMissing = finding.finding_type === 'missing_protection';

  return (
    <article
      data-testid={`finding-card-${index}`}
      className="print-avoid-break bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-7 space-y-5 transition-colors"
    >
      {/* Top Meta & Title */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 font-semibold border rounded-md ${
              SEVERITY_BADGE[finding.severity]
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            {SEVERITY_LABEL[finding.severity]}
          </span>
          <span className="inline-flex items-center px-2 py-0.5 font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-md">
            {isMissing ? 'Missing Protection' : 'Toxic Clause'}
          </span>
          <span className="text-slate-500 dark:text-slate-400 font-medium">
            {finding.category} <span aria-hidden="true">&middot;</span> {finding.section_reference}
          </span>
          {isFreePreview && (
            <span className="ml-auto text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              Free Preview Unlocked
            </span>
          )}
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
          {index + 1}. {finding.clause_title}
        </h3>
      </div>

      {/* Exact Verbatim Quote OR Missing Protection Scope */}
      {finding.exact_quote ? (
        <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-lg p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <FileSearch className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
            <span>Verified Verbatim Contract Quote</span>
          </div>
          <blockquote className="text-sm leading-relaxed text-slate-800 dark:text-slate-200 font-mono">
            &ldquo;{finding.exact_quote}&rdquo;
          </blockquote>
        </div>
      ) : (
        <div className="bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/70 rounded-lg p-4 space-y-1">
          <p className="text-xs font-semibold text-amber-900 dark:text-amber-300">
            Missing Commercial Safeguard — Checked: {finding.section_reference}
          </p>
          <p className="text-sm text-amber-950/80 dark:text-amber-200/80">
            This protection was not found anywhere in the reviewed contract text.
          </p>
        </div>
      )}

      {/* Why It Hurts */}
      <div className="space-y-1">
        <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">Why It Hurts Your Business</h4>
        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
          {finding.why_it_hurts}
        </p>
      </div>

      {/* Actionable Redline & Negotiation Email */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-800">
        {/* Suggested Redline */}
        <div className="bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-lg p-4 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                <PenLine className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                <span>Suggested Redline</span>
              </div>
              <CopyButton
                text={finding.suggested_redline}
                label="Copy Redline"
                ariaLabel={`Copy suggested redline for ${finding.clause_title}`}
              />
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 font-mono whitespace-pre-wrap">
              {finding.suggested_redline}
            </p>
          </div>
        </div>

        {/* Negotiation Email */}
        <div className="bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-lg p-4 flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                <Mail className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" aria-hidden="true" />
                <span>Client Negotiation Email</span>
              </div>
              <CopyButton
                text={finding.negotiation_email}
                label="Copy Email"
                ariaLabel={`Copy negotiation email for ${finding.clause_title}`}
              />
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
              {finding.negotiation_email}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
