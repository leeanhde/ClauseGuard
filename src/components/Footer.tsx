import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site.ts';

export const LEGAL_DISCLAIMER_TEXT =
  'Disclaimer: ClauseGuard is an automated commercial deal-terms analysis tool designed for informational purposes only. It is not a law firm, does not provide legal advice, and does not create an attorney-client relationship. Always verify AI-generated flags against your original document and consult a qualified attorney before signing high-value or complex legal agreements.';

export function Footer() {
  const displayHost = SITE_CONFIG.domain.replace(/^https?:\/\//, '');

  return (
    <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-20 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1">
            <Link to="/" className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {SITE_CONFIG.brandName}
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Zero-Retention Commercial Risk &amp; Deal-Terms Scanner for Independent Contractors.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-400"
          >
            <Link to="/clauses" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap">
              24 Clause Guides
            </Link>
            <Link to="/terms" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap">
              Terms of Service
            </Link>
            <Link to="/privacy" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap">
              Privacy Policy
            </Link>
            <Link to="/refund" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap">
              Refund Policy
            </Link>
            <Link
              to="/clauses/uncapped-liability-freelance-contract"
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap"
            >
              Uncapped Liability Guide
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap"
            >
              {SITE_CONFIG.supportEmail}
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 max-w-5xl">
            {LEGAL_DISCLAIMER_TEXT}
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName} ({displayHost}). Operated by{' '}
            {SITE_CONFIG.operatorLegalName}, Independent Individual Developer,{' '}
            {SITE_CONFIG.operatorCountry}. Payments &amp; global tax handled by Polar Software, Inc.
            (Polar.sh).
          </p>
        </div>
      </div>
    </footer>
  );
}
