import { Link } from 'react-router-dom';

export const LEGAL_DISCLAIMER_TEXT =
  'Disclaimer: ClauseGuard is an automated commercial deal-terms analysis tool designed for informational purposes only. It is not a law firm, does not provide legal advice, and does not create an attorney-client relationship. Always verify AI-generated flags against your original document and consult a qualified attorney before signing high-value or complex legal agreements.';

export function Footer() {
  return (
    <footer className="no-print border-t border-slate-200 bg-white mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1">
            <Link to="/" className="text-base font-bold tracking-tight text-slate-900">
              ClauseGuard
            </Link>
            <p className="text-sm text-slate-500">
              Zero-Retention Commercial Risk &amp; Deal-Terms Scanner for Independent Contractors.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600"
          >
            <Link to="/terms" className="hover:text-slate-900 transition-colors whitespace-nowrap">
              Terms of Service
            </Link>
            <Link to="/privacy" className="hover:text-slate-900 transition-colors whitespace-nowrap">
              Privacy Policy
            </Link>
            <Link to="/refund" className="hover:text-slate-900 transition-colors whitespace-nowrap">
              Refund Policy
            </Link>
            <Link
              to="/clauses/uncapped-liability-freelance-contract"
              className="hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              Uncapped Liability Guide
            </Link>
            <a
              href="mailto:support@clauseguard.com"
              className="hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              support@clauseguard.com
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-100 space-y-3">
          <p className="text-xs leading-relaxed text-slate-500 max-w-5xl">
            {LEGAL_DISCLAIMER_TEXT}
          </p>
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} ClauseGuard (clauseguard.com). Operated by [Your Full Legal Name], Independent Individual Developer, Vietnam. Payments &amp; global tax handled by Polar Software, Inc. (Polar.sh).
          </p>
        </div>
      </div>
    </footer>
  );
}
