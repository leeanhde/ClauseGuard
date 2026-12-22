import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site.ts';

export function PrivacyPage() {
  useEffect(() => {
    document.title = 'Privacy Policy — ClauseGuard';
  }, []);

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <article className="bg-white border border-slate-200 rounded-2xl p-7 sm:p-10 space-y-8">
        <header className="space-y-3 pb-6 border-b border-slate-200">
          <div className="text-xs font-medium text-slate-500">
            Zero-Retention Architecture &middot; Effective Date: December 17, 2026
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Privacy Policy</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            {SITE_CONFIG.brandName} ({SITE_CONFIG.domain}), operated by{' '}
            {SITE_CONFIG.operatorLegalName}, Independent Individual Developer (
            {SITE_CONFIG.operatorCountry}), is engineered from the ground up around a{' '}
            <strong>Zero-Retention</strong> data architecture so your confidential client contracts
            never sit in a third-party database or cloud storage bucket.
          </p>
        </header>

        <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900">1. Zero-Retention Document Architecture</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Local Browser Extraction &amp; PII Redaction:</strong> When you upload a{' '}
              <code>.PDF</code> or <code>.DOCX</code> file, text extraction happens locally inside
              your browser using <code>pdfjs-dist</code> and <code>mammoth</code>. With the
              default-ON PII Redaction toggle enabled, emails, phone numbers, SSN/EINs, and
              IBAN/bank numbers are scrubbed locally into redacted placeholders before text ever
              leaves your device.
            </li>
            <li>
              <strong>Volatile RAM-Only Server Processing:</strong> Extracted text (or raw scanned
              PDFs when you give explicit modal consent) is processed exclusively in volatile
              server memory (RAM) on stateless Google Cloud Run instances. Files are never written
              to disk, never uploaded to storage buckets, and never inserted into a database.
            </li>
            <li>
              <strong>Stateless 24-Hour Browser Storage:</strong> Locked report findings are
              encrypted with AES-256-GCM and returned directly to your browser&rsquo;s{' '}
              <code>localStorage</code> with an automatic 24-hour expiration timestamp so page
              refreshes preserve your scan while server storage remains strictly zero.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900">2. AI Processing (Paid Tier, Zero Training)</h2>
          <p>
            Contract text is transmitted over TLS to the <strong>Google Gemini API Paid Tier</strong>{' '}
            with stateless single-turn settings (<code>store: false</code>). Under Google&rsquo;s
            Paid Tier API data governance terms, your inputs and outputs are{' '}
            <strong>not used to train Google AI models</strong>.
          </p>
        </section>

        <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900">3. Strictly Minimal Data We Collect</h2>
          <p>We do not require accounts, passwords, or sign-ups. The only records retained are:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Polar Order &amp; License Metadata:</strong> Billing email, invoice/tax
              records, order ID, and License Key activation count managed by Polar Software, Inc.
            </li>
            <li>
              <strong>Cryptographic Anti-Replay Hashes:</strong> One-way SHA-256 report hashes
              paired with redeemed Polar checkout IDs stored in Google Cloud Firestore solely to
              prevent receipt replay across different documents. These hashes cannot be reversed
              into contract text.
            </li>
            <li>
              <strong>Edge Bot &amp; Abuse Protection:</strong> Cloudflare Turnstile and WAF edge
              security signals to prevent automated abuse.
            </li>
            <li>
              <strong>Anonymous Aggregate Funnel Analytics:</strong> Non-PII counts such as file
              format type, scan duration, and checkout funnel steps. Contract text, file names,
              and personal identifiers are never logged.
            </li>
          </ul>
        </section>

        <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900">4. Sub-Processors</h2>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Sub-Processor</th>
                  <th className="py-2.5 px-4 font-semibold">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900">Cloudflare, Inc.</td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Edge DNS, TLS termination, WAF rate limiting, and Turnstile bot protection
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900">Google Cloud Platform</td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Stateless Cloud Run compute, Paid-Tier Gemini API inference, Firestore
                    anti-replay hashes
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-slate-900">Polar Software, Inc.</td>
                  <td className="py-2.5 px-4 text-slate-600">
                    Merchant of Record, global tax compliance, checkout, and 3-Scan License Keys
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-3 text-sm text-slate-700 leading-relaxed">
          <h2 className="text-lg font-bold text-slate-900">5. GDPR, CCPA &amp; Privacy Rights</h2>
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
            <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="text-emerald-700 underline">
              {SITE_CONFIG.supportEmail}
            </a>
            . We respond to all verified privacy requests within <strong>14 calendar days</strong>.
          </p>
        </section>
      </article>
    </main>
  );
}
