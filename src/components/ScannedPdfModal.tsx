import { AlertTriangle, ShieldAlert, X } from 'lucide-react';

interface ScannedPdfModalProps {
  fileName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ScannedPdfModal({ fileName, onCancel, onConfirm }: ScannedPdfModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scanned-pdf-modal-title"
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/70 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3
                id="scanned-pdf-modal-title"
                className="text-lg font-bold text-slate-900 dark:text-slate-50 tracking-tight"
              >
                Scanned Image PDF Detected
              </h3>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate max-w-xs">{fileName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close scanned PDF confirmation dialog"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <p>
            Local text extraction found fewer than 100 characters in this PDF, which means it is
            likely a scanned image rather than selectable text. Because of this,{' '}
            <strong className="text-slate-900 dark:text-slate-100">local browser PII redaction cannot scrub image pixels</strong> before upload.
          </p>
          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg p-3.5 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
            <ShieldAlert className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              With your consent, ClauseGuard will stream the raw PDF strictly into volatile server
              RAM for Paid-Tier Gemini multimodal reading (zero AI training, never written to disk
              or cloud storage).
            </span>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Cancel Upload
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400 rounded-lg transition-colors cursor-pointer"
          >
            Proceed with RAM-Only PDF Scan
          </button>
        </div>
      </div>
    </div>
  );
}
