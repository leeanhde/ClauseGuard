import { useCallback, useMemo, useRef, useState } from 'react';
import {
  FileSearch,
  FileText,
  HardDrive,
  Lock,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { extractDocumentLocally } from '../utils/documentExtract.ts';
import { redactPiiLocally } from '../utils/piiRedaction.ts';
import { SAMPLE_TRAP_CONTRACT } from '../data/sampleContract.ts';
import { trackEvent } from '../utils/analytics.ts';
import { TurnstileHook } from './TurnstileHook.tsx';
import { ScannedPdfModal } from './ScannedPdfModal.tsx';

export interface ScanRequestPayload {
  text?: string;
  rawPdfFile?: File;
  sourceLabel: string;
  fileType: 'pdf' | 'docx' | 'paste' | 'demo' | 'scanned_pdf';
  redactedCount: number;
  turnstileToken?: string;
}

interface ContractScannerProps {
  isScanning: boolean;
  scanError: string | null;
  onScanSubmit: (payload: ScanRequestPayload) => Promise<void>;
}

export function ContractScanner({
  isScanning,
  scanError,
  onScanSubmit,
}: ContractScannerProps) {
  const [activeTab, setActiveTab] = useState<'upload' | 'paste'>('upload');
  const [piiRedactionOn, setPiiRedactionOn] = useState(true);
  const [pastedText, setPastedText] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [extractingFile, setExtractingFile] = useState(false);
  const [lastUploadedRedactedCount, setLastUploadedRedactedCount] = useState<number | null>(null);
  const [pendingScannedPdf, setPendingScannedPdf] = useState<File | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | undefined>(undefined);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleTurnstileToken = useCallback((token: string | undefined) => {
    setTurnstileToken(token);
  }, []);

  // Live local PII preview for the Paste Contract Text tab
  const livePasteRedaction = useMemo(() => {
    if (!piiRedactionOn || !pastedText.trim()) {
      return { redactedText: pastedText, redactedCount: 0 };
    }
    return redactPiiLocally(pastedText);
  }, [pastedText, piiRedactionOn]);

  const processFile = async (file: File) => {
    setLocalError(null);
    setLastUploadedRedactedCount(null);
    setExtractingFile(true);

    try {
      const extracted = await extractDocumentLocally(file);

      if (extracted.isScannedPdf) {
        setPendingScannedPdf(file);
        return;
      }

      const redaction = piiRedactionOn
        ? redactPiiLocally(extracted.text)
        : { redactedText: extracted.text, redactedCount: 0 };

      setLastUploadedRedactedCount(redaction.redactedCount);
      trackEvent('document_uploaded', {
        file_type: extracted.fileType,
        redacted_count: redaction.redactedCount,
      });

      await onScanSubmit({
        text: redaction.redactedText,
        sourceLabel: extracted.fileName,
        fileType: extracted.fileType,
        redactedCount: redaction.redactedCount,
        turnstileToken,
      });
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Unable to read this file.');
    } finally {
      setExtractingFile(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void processFile(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void processFile(file);
    }
  };

  const handleConfirmScannedPdf = async () => {
    if (!pendingScannedPdf) return;
    const file = pendingScannedPdf;
    setPendingScannedPdf(null);
    trackEvent('document_uploaded', { file_type: 'scanned_pdf', redacted_count: 0 });

    await onScanSubmit({
      rawPdfFile: file,
      sourceLabel: `${file.name} (Scanned PDF)`,
      fileType: 'scanned_pdf',
      redactedCount: 0,
      turnstileToken,
    });
  };

  const handlePasteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    const raw = pastedText.trim();
    if (raw.length < 40) {
      setLocalError('Please paste at least 40 characters of your contract to run a risk scan.');
      return;
    }

    const redaction = piiRedactionOn
      ? redactPiiLocally(raw)
      : { redactedText: raw, redactedCount: 0 };

    trackEvent('document_uploaded', {
      file_type: 'paste',
      redacted_count: redaction.redactedCount,
    });

    await onScanSubmit({
      text: redaction.redactedText,
      sourceLabel: 'Pasted Contract Text',
      fileType: 'paste',
      redactedCount: redaction.redactedCount,
      turnstileToken,
    });
  };

  const handleDemoClick = async () => {
    setLocalError(null);
    trackEvent('demo_sample_clicked');

    const redaction = piiRedactionOn
      ? redactPiiLocally(SAMPLE_TRAP_CONTRACT)
      : { redactedText: SAMPLE_TRAP_CONTRACT, redactedCount: 0 };

    setLastUploadedRedactedCount(redaction.redactedCount);

    await onScanSubmit({
      text: redaction.redactedText,
      sourceLabel: 'Sample Trap Contract (Demo)',
      fileType: 'demo',
      redactedCount: redaction.redactedCount,
      turnstileToken,
    });
  };

  const activeRedactedBadgeCount =
    activeTab === 'paste' && pastedText.trim().length > 0
      ? livePasteRedaction.redactedCount
      : lastUploadedRedactedCount;

  const displayedError = localError || scanError;

  return (
    <div id="scanner" className="w-full max-w-3xl mx-auto">
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 space-y-4">
        {/* Top Mode Tabs + 1-Click Demo Action */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div
            role="tablist"
            aria-label="Contract input method"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'upload'}
              onClick={() => {
                setActiveTab('upload');
                setLocalError(null);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'upload'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Upload .PDF / .DOCX
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'paste'}
              onClick={() => {
                setActiveTab('paste');
                setLocalError(null);
              }}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'paste'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Paste Contract Text
            </button>
          </div>

          <button
            type="button"
            disabled={isScanning || extractingFile}
            onClick={handleDemoClick}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <FileSearch className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            <span>Try Sample Trap Contract (1-Click Demo)</span>
          </button>
        </div>

        {/* Input Body: Upload Dropzone OR Paste Textarea */}
        {activeTab === 'upload' ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            className={`relative rounded-xl border-2 border-dashed p-6 sm:p-7 text-center transition-colors ${
              dragActive
                ? 'border-emerald-500 bg-emerald-50/40'
                : 'border-slate-300 bg-slate-50/60 hover:border-slate-400'
            }`}
          >
            <input
              ref={fileInputRef}
              id="contract-file-input"
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileChange}
              disabled={isScanning || extractingFile}
              className="sr-only"
            />

            <div className="flex flex-col items-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center">
                <Upload className="w-5 h-5 text-slate-700" aria-hidden="true" />
              </div>

              <div className="space-y-1">
                <p className="text-base font-bold text-slate-900">
                  {extractingFile
                    ? 'Extracting contract text locally in your browser...'
                    : isScanning
                      ? 'Scanning 24 commercial risk checkpoints...'
                      : 'Drop your .PDF or .DOCX contract here'}
                </p>
                <p className="text-xs sm:text-sm text-slate-500">
                  Independent Contractor Agreements, MSAs, SOWs, or NDAs &middot; Max 10MB
                </p>
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
                <label
                  htmlFor="contract-file-input"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  Choose .PDF or .DOCX File
                </label>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePasteSubmit} className="space-y-3">
            <label htmlFor="paste-contract-textarea" className="sr-only">
              Paste your contract text
            </label>
            <textarea
              id="paste-contract-textarea"
              rows={8}
              value={pastedText}
              onChange={(e) => setPastedText(e.target.value)}
              placeholder="Paste your Independent Contractor Agreement, MSA, or SOW text here..."
              className="w-full p-4 text-sm font-mono leading-relaxed text-slate-800 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:bg-white focus:border-slate-900 resize-y"
            />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <span className="text-xs text-slate-500 font-mono tabular-nums">
                {pastedText.trim().length.toLocaleString()} characters
              </span>
              <button
                type="submit"
                disabled={isScanning}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer disabled:opacity-60"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>{isScanning ? 'Scanning Contract...' : 'Scan Contract for Risks'}</span>
              </button>
            </div>
          </form>
        )}

        {/* Local Browser PII Redaction Toggle (Default ON) */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
          <div className="flex items-start justify-between gap-4">
            <label
              htmlFor="pii-redaction-toggle"
              className="text-xs sm:text-sm font-medium text-slate-800 leading-snug cursor-pointer select-none"
            >
              Auto-redact emails, phone numbers, SSN/EIN, and IBAN/bank numbers locally in my
              browser before sending.
            </label>
            <button
              id="pii-redaction-toggle"
              type="button"
              role="switch"
              aria-checked={piiRedactionOn}
              onClick={() => setPiiRedactionOn((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                piiRedactionOn ? 'bg-emerald-600' : 'bg-slate-300'
              }`}
            >
              <span className="sr-only">Toggle local browser PII redaction</span>
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  piiRedactionOn ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {piiRedactionOn &&
            typeof activeRedactedBadgeCount === 'number' &&
            activeRedactedBadgeCount > 0 && (
              <div
                data-testid="pii-redacted-badge"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span>
                  {activeRedactedBadgeCount} sensitive{' '}
                  {activeRedactedBadgeCount === 1 ? 'item' : 'items'} redacted locally in your
                  browser.
                </span>
              </div>
            )}
        </div>

        {/* Cloudflare Turnstile Hook (silent when site key unset in dev) */}
        <TurnstileHook onToken={handleTurnstileToken} />

        {/* Error Display */}
        {displayedError && (
          <div
            role="alert"
            className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
          >
            {displayedError}
          </div>
        )}

        {/* Loading State Indicator */}
        {isScanning && (
          <div
            aria-live="polite"
            className="bg-slate-900 text-white rounded-xl px-4 py-3.5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span
                className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin shrink-0"
                aria-hidden="true"
              />
              <span className="text-xs sm:text-sm font-medium">
                Analyzing payment traps, IP grabs, scope risks, and liability caps in RAM...
              </span>
            </div>
            <span className="text-xs font-mono text-emerald-300 whitespace-nowrap">
              ~15–30s
            </span>
          </div>
        )}
      </div>

      {/* Trust Strip Directly Under Dropzone (3 Icon Badges) */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-center gap-2.5">
          <HardDrive className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
          <span className="text-xs font-semibold text-slate-800">
            Zero File Storage (Processed in RAM Only)
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-center gap-2.5">
          <Lock className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
          <span className="text-xs font-semibold text-slate-800">
            Paid API Tier (Zero AI Training)
          </span>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
          <span className="text-xs font-semibold text-slate-800">
            Local Browser PII Redaction
          </span>
        </div>
      </div>

      {/* Scanned PDF Fallback Confirmation Modal */}
      {pendingScannedPdf && (
        <ScannedPdfModal
          fileName={pendingScannedPdf.name}
          onCancel={() => setPendingScannedPdf(null)}
          onConfirm={handleConfirmScannedPdf}
        />
      )}
    </div>
  );
}
