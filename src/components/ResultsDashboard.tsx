import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Printer,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import type {
  Finding,
  Severity,
  StoredScanRecord,
  UnlockApiResponse,
} from '../../shared/types.ts';
import { RiskScoreGauge } from './RiskScoreGauge.tsx';
import { FindingCard } from './FindingCard.tsx';
import { PaywallSection } from './PaywallSection.tsx';
import { CopyButton } from './CopyButton.tsx';
import { LEGAL_DISCLAIMER_TEXT } from './Footer.tsx';
import {
  buildCombinedNegotiationEmail,
  buildRedlineTextDocument,
} from '../utils/exportReport.ts';

interface ResultsDashboardProps {
  record: StoredScanRecord;
  onReset: () => void;
  onUnlocked: (findings: Finding[], method: UnlockApiResponse['method']) => void;
}

export function ResultsDashboard({ record, onReset, onUnlocked }: ResultsDashboardProps) {
  const [severityFilter, setSeverityFilter] = useState<'ALL' | Severity>('ALL');
  const { scan, unlockedFindings, sourceLabel, redactedCount } = record;
  const isUnlocked = Array.isArray(unlockedFindings) && unlockedFindings.length > 0;
  const totalFindingsCount = isUnlocked
    ? unlockedFindings.length
    : (scan.free_finding ? 1 : 0) + scan.locked_teasers.length;

  const combinedEmail = useMemo(() => {
    if (!isUnlocked || !unlockedFindings) return '';
    return buildCombinedNegotiationEmail(scan.contract_summary, unlockedFindings);
  }, [isUnlocked, unlockedFindings, scan.contract_summary]);

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadRedlinesTxt = () => {
    if (!unlockedFindings) return;
    const content = buildRedlineTextDocument(
      sourceLabel,
      scan.contract_summary,
      unlockedFindings
    );
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'clauseguard-redlines-report.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (!scan.is_valid_contract) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800/70 rounded-2xl p-8 space-y-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                Document Not Recognized as a Service Contract
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {scan.rejection_reason ||
                  'ClauseGuard only analyzes freelance agreements, independent contractor contracts, MSAs, SOWs, and NDAs.'}
              </p>
            </div>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Scan Another Document
            </button>
          </div>
        </div>
      </section>
    );
  }

  const displayedFindings: Finding[] = isUnlocked
    ? unlockedFindings.filter((f) =>
        severityFilter === 'ALL' ? true : f.severity === severityFilter
      )
    : scan.free_finding
      ? [scan.free_finding]
      : [];

  return (
    <section
      aria-label="Contract Risk Analysis Results"
      className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8"
    >
      {/* Print-Only Legal Disclaimer Header */}
      <div className="print-only border-b border-slate-300 pb-4 mb-6 space-y-1.5">
        <div className="flex items-center justify-between">
          <strong className="text-base font-bold text-slate-900">
            ClauseGuard Commercial Risk &amp; Deal-Terms Report
          </strong>
          <span className="text-xs text-slate-500 font-mono">
            Generated {new Date(record.scannedAt).toLocaleDateString()}
          </span>
        </div>
        <p className="text-[9pt] leading-snug text-slate-600">{LEGAL_DISCLAIMER_TEXT}</p>
      </div>

      {/* Top Action Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-slate-100">{sourceLabel}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{scan.contract_summary.document_type}</span>
          {redactedCount > 0 && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 rounded-md">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                {redactedCount} sensitive {redactedCount === 1 ? 'item' : 'items'} redacted locally
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isUnlocked && (
            <>
              <CopyButton
                text={combinedEmail}
                label="Copy All-in-One Email"
                ariaLabel="Copy combined negotiation email covering all unlocked findings"
              />
              <button
                type="button"
                onClick={handleDownloadRedlinesTxt}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                Redlines (.TXT)
              </button>
              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                Download / Print PDF Report
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Scan Another Contract
          </button>
        </div>
      </div>

      {/* Summary Header Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center gap-8 transition-colors">
        <RiskScoreGauge
          score={scan.contract_summary.overall_risk_score}
          riskLevel={scan.contract_summary.risk_level}
        />

        <div className="flex-1 space-y-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <span>{scan.contract_summary.document_type}</span>
              <span aria-hidden="true">&middot;</span>
              <span>
                {totalFindingsCount} Commercial Risk{' '}
                {totalFindingsCount === 1 ? 'Flag' : 'Flags'} Identified
              </span>
              {isUnlocked && (
                <>
                  <span aria-hidden="true">&middot;</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Full Report Unlocked
                  </span>
                </>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Executive Commercial Risk Summary
            </h1>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
            {scan.contract_summary.executive_summary}
          </p>

          {/* Severity Counts Strip */}
          <div className="grid grid-cols-3 gap-3 pt-2 max-w-md">
            <div className="bg-red-50/70 dark:bg-red-950/40 border border-red-200/80 dark:border-red-800/70 rounded-lg px-3.5 py-2.5">
              <div className="text-xl font-bold text-red-800 dark:text-red-300 font-mono tabular-nums">
                {scan.contract_summary.high_risk_count}
              </div>
              <div className="text-xs font-medium text-red-700 dark:text-red-400">High Risk</div>
            </div>
            <div className="bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/70 rounded-lg px-3.5 py-2.5">
              <div className="text-xl font-bold text-amber-800 dark:text-amber-300 font-mono tabular-nums">
                {scan.contract_summary.medium_risk_count}
              </div>
              <div className="text-xs font-medium text-amber-700 dark:text-amber-400">Medium Risk</div>
            </div>
            <div className="bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/80 dark:border-blue-800/70 rounded-lg px-3.5 py-2.5">
              <div className="text-xl font-bold text-blue-800 dark:text-blue-300 font-mono tabular-nums">
                {scan.contract_summary.low_risk_count}
              </div>
              <div className="text-xs font-medium text-blue-700 dark:text-blue-400">Low Risk</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar when Unlocked */}
      {isUnlocked && unlockedFindings.length > 1 && (
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
            All {unlockedFindings.length} Verified Findings, Redlines &amp; Emails
          </h2>
          <div
            role="group"
            aria-label="Filter findings by severity"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 border border-transparent dark:border-slate-800 rounded-lg"
          >
            {(['ALL', 'HIGH', 'MEDIUM', 'LOW'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setSeverityFilter(level)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  severityFilter === level
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-50 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                {level === 'ALL'
                  ? `All (${unlockedFindings.length})`
                  : level === 'HIGH'
                    ? `High (${scan.contract_summary.high_risk_count})`
                    : level === 'MEDIUM'
                      ? `Medium (${scan.contract_summary.medium_risk_count})`
                      : `Low (${scan.contract_summary.low_risk_count})`}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Unlocked Finding Cards (or Free Finding #1) */}
      <div className="space-y-5">
        {displayedFindings.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              No findings match this filter.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select &ldquo;All&rdquo; to view all identified commercial risks.
            </p>
          </div>
        ) : (
          displayedFindings.map((finding, idx) => (
            <FindingCard
              key={`${finding.risk_id}-${idx}`}
              finding={finding}
              index={idx}
              isFreePreview={!isUnlocked && idx === 0}
            />
          ))
        )}
      </div>

      {/* Paywall & Blurred Locked Teasers (only when not yet unlocked) */}
      {!isUnlocked && scan.locked_teasers.length > 0 && (
        <PaywallSection
          lockedTeasers={scan.locked_teasers}
          totalFindingsCount={totalFindingsCount}
          reportHash={scan.report_hash}
          encryptedReport={scan.encrypted_report}
          onUnlocked={onUnlocked}
        />
      )}
    </section>
  );
}
