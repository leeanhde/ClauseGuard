import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site.ts';

export function TermsPage() {
  useEffect(() => {
    document.title = 'Terms of Service — ClauseGuard';
  }, []);

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-7 sm:p-10 space-y-8">
        <header className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Compliance &middot; Effective Date: December 17, 2026
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Terms of Service</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of{' '}
            <strong className="text-slate-900 dark:text-slate-100">{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.domain}), operated by{' '}
            <strong className="text-slate-900 dark:text-slate-100">{SITE_CONFIG.operatorLegalName}</strong>, an Independent Individual Developer
            based in {SITE_CONFIG.operatorCountry} (&ldquo;Operator&rdquo;, &ldquo;we&rdquo;, or
            &ldquo;us&rdquo;). Support inquiries may be directed to{' '}
            <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-emerald-700 dark:text-emerald-400 underline">
              {SITE_CONFIG.supportEmail}
            </a>
            .
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
            1. Not Legal Advice &mdash; Commercial Risk Software Tool Only
          </h2>
          <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 rounded-xl p-4 text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
            <strong>IMPORTANT DISCLAIMER:</strong> ClauseGuard is an automated commercial risk and
            deal-terms analysis software tool designed strictly for informational and business
            negotiation purposes. ClauseGuard is <strong>not</strong> a law firm, does{' '}
            <strong>not</strong> provide legal advice, legal representation, or legal opinions, and
            your use of this service does <strong>not</strong> create an attorney-client
            relationship. Automated AI outputs may contain omissions or inaccuracies. You must
            always verify every flagged quote against your original contract document and consult a
            licensed attorney in your jurisdiction before signing high-value, regulated, or complex
            legal agreements.
          </div>
        </section>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">2. Eligibility &amp; Acceptable Use</h2>
          <p>
            You must be at least 18 years old and legally capable of entering into binding
            agreements to use ClauseGuard. You agree to upload only documents that you own or have
            lawful permission to review for commercial terms.
          </p>
          <p>You agree not to:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              Attempt to bypass paywall encryption, replay payment receipts or checkout identifiers
              across multiple contracts, or abuse license key activations.
            </li>
            <li>
              Submit prompt-injection payloads, automated scraping traffic, or abusive volumes
              designed to disrupt service availability or bypass bot verification.
            </li>
            <li>
              Upload unlawful, malicious, or non-contract content intended to exploit server
              resources.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
            3. Pay-Per-Scan Pricing &amp; Merchant of Record (Polar.sh)
          </h2>
          <p>
            ClauseGuard operates strictly on a pay-per-scan model with zero recurring
            subscriptions:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-slate-900 dark:text-slate-100">Free Preview ($0):</strong> Includes the 0&ndash;100 Commercial Risk Score,
              Executive Summary, severity counts, and 1 full HIGH-severity finding unlocked.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">Single Full Unlock ($9 USD, one-time):</strong> Unlocks all findings,
              suggested redlines, client negotiation emails, and printable PDF export for one (1)
              analyzed document.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">3-Scan Credit Pack ($19 USD, one-time):</strong> Issues a Polar License Key
              valid for three (3) full report unlocks across separate contracts, delivered via
              email.
            </li>
          </ul>
          <p>
            All paid transactions are processed by <strong className="text-slate-900 dark:text-slate-100">Polar Software, Inc.</strong>{' '}
            (&ldquo;Polar.sh&rdquo;), which acts as our authorized{' '}
            <strong className="text-slate-900 dark:text-slate-100">Merchant of Record</strong>. Polar.sh handles payment processing, invoicing,
            receipts, and global VAT, GST, and Sales Tax calculation and remittance. Refunds are
            governed by our{' '}
            <Link to="/refund" className="text-emerald-700 dark:text-emerald-400 underline">
              14-Day 100% Money-Back Guarantee Refund Policy
            </Link>
            .
          </p>
        </section>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">4. 3-Scan License Keys</h2>
          <p>
            License Keys issued with the $19 3-Scan Credit Pack remain valid until all three (3)
            unlock credits have been redeemed. Each activation is cryptographically bound to the
            specific report hash unlocked at the time of redemption. Unused activations are
            deactivated if a full refund is granted.
          </p>
        </section>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
            5. Document Ownership &amp; License to Generated Outputs
          </h2>
          <p>
            We claim <strong className="text-slate-900 dark:text-slate-100">zero ownership</strong> over any contract, agreement, or text you
            upload or paste into ClauseGuard. Under our zero-retention architecture, uploaded
            documents are processed strictly in volatile server RAM and are never stored on disk or
            in databases.
          </p>
          <p>
            Subject to compliance with these Terms, we grant you a perpetual, worldwide,
            royalty-free, non-exclusive license to copy, edit, share, and use all generated risk
            summaries, suggested contract redlines, and negotiation emails for your personal or
            commercial freelance business.
          </p>
        </section>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
            6. &ldquo;AS-IS&rdquo; Disclaimer &amp; Limitation of Liability
          </h2>
          <p>
            ClauseGuard is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis
            without warranties of any kind, whether express or implied, including merchantability,
            fitness for a particular purpose, or legal sufficiency.
          </p>
          <p>
            To the maximum extent permitted by applicable law, neither the Operator nor Polar
            Software, Inc. shall be liable for any indirect, incidental, special, consequential, or
            punitive damages, lost profits, or contract disputes arising from your reliance on
            ClauseGuard outputs. Our total aggregate liability for any claim arising out of or
            relating to ClauseGuard shall strictly not exceed the total fees you actually paid to
            ClauseGuard during the twelve (12) months preceding the claim.
          </p>
        </section>
      </article>
    </main>
  );
}
