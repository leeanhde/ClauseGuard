import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site.ts';

export function PrivacyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy — ClauseGuard';
  }, []);

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-7 sm:p-10 space-y-8">
        <header className="space-y-3 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Zero-Retention Architecture &middot; Effective Date: December 17, 2026
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Privacy Policy</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}), operated by{' '}
            {SITE_CONFIG.operatorLegalName}, Independent Individual Developer (
            {SITE_CONFIG.operatorCountry}), is engineered from the ground up around a{' '}
            <strong className="text-slate-900 dark:text-slate-100">Zero-Retention</strong> data architecture so your confidential client contracts
            never sit in a third-party database or cloud storage bucket.
          </p>
        </header>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">1. Zero-Retention Document Architecture</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-slate-900 dark:text-slate-100">Local Browser Extraction &amp; PII Redaction:</strong> When you upload a{' '}
              <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs">.PDF</code> or{' '}
              <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs">.DOCX</code> file, text extraction happens locally inside
              your browser using <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs">pdfjs-dist</code> and{' '}
              <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs">mammoth</code>. With the
              default-ON PII Redaction toggle enabled, emails, phone numbers, SSN/EINs, and
              IBAN/bank numbers are scrubbed locally into redacted placeholders before text ever
              leaves your device.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">Volatile RAM-Only Server Processing:</strong> Extracted text (or raw scanned
              PDFs when you give explicit modal consent) is processed exclusively in volatile
              server memory (RAM) on stateless Google Cloud Run instances. Files are never written
              to disk, never uploaded to storage buckets, and never inserted into a database.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">Stateless 24-Hour Browser Storage:</strong> Locked report findings are
              encrypted with AES-256-GCM and returned directly to your browser&rsquo;s{' '}
              <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs">localStorage</code> with an automatic 24-hour expiration timestamp so page
              refreshes preserve your scan while server storage remains strictly zero.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">2. AI Processing (Paid Tier, Zero Training)</h2>
          <p>
            Contract text is transmitted over TLS to the <strong className="text-slate-900 dark:text-slate-100">Google Gemini API Paid Tier</strong>{' '}
            with stateless single-turn settings (<code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs">store: false</code>). Under Google&rsquo;s
            Paid Tier API data governance terms, your inputs and outputs are{' '}
            <strong className="text-slate-900 dark:text-slate-100">not used to train Google AI models</strong>.
          </p>
        </section>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">3. Strictly Minimal Data We Collect</h2>
          <p>We do not require accounts, passwords, or sign-ups. The only records retained are:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong className="text-slate-900 dark:text-slate-100">Polar Order &amp; License Metadata:</strong> Billing email, invoice/tax
              records, order ID, and License Key activation count managed by Polar Software, Inc.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">Cryptographic Anti-Replay Hashes:</strong> One-way SHA-256 report hashes
              paired with redeemed Polar checkout IDs stored in Google Cloud Firestore solely to
              prevent receipt replay across different documents. These hashes cannot be reversed
              into contract text.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">Edge Bot &amp; Abuse Protection:</strong> Cloudflare Turnstile and WAF edge
              security signals to prevent automated abuse.
            </li>
            <li>
              <strong className="text-slate-900 dark:text-slate-100">Anonymous Aggregate Funnel Analytics:</strong> Non-PII counts such as file
              format type, scan duration, and checkout funnel steps. Contract text, file names,
              and personal identifiers are never logged.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">4. Sub-Processors</h2>
          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Sub-Processor</th>
                  <th className="py-2.5 px-4 font-semibold">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-slate-100">Cloudflare, Inc.</td>
                  <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                    Edge DNS, TLS termination, WAF rate limiting, and Turnstile bot protection
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-slate-100">Google Cloud Platform</td>
                  <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                    Stateless Cloud Run compute, Paid-Tier Gemini API inference, Firestore
                    anti-replay hashes
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-slate-100">Polar Software, Inc.</td>
                  <td className="py-2.5 px-4 text-slate-600 dark:text-slate-300">
                    Merchant of Record, global tax compliance, checkout, and 3-Scan License Keys
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">5. GDPR, CCPA &amp; Privacy Rights</h2>
          <p>
            Depending on your jurisdiction (including the EEA, UK, and California), you have the
            right to request access to, correction of, or deletion of any billing or anti-replay
            metadata associated with your purchase. Because we never store your uploaded contracts,
            there are no contract files to delete on our servers; you can clear your local browser
            report anytime by clicking &ldquo;Scan Another Contract&rdquo; or clearing browser
            storage.
          </p>
          <p>
            To exercise your privacy rights, email{' '}
            <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-emerald-700 dark:text-emerald-400 underline">
              {SITE_CONFIG.supportEmail}
            </a>
            . We respond to all verified privacy requests within <strong className="text-slate-900 dark:text-slate-100">14 calendar days</strong>.
          </p>
        </section>
      </article>
    </main>
  );
}
