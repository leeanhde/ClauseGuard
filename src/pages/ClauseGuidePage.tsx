import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { getClauseGuideBySlug, getRelatedClauseGuides } from '../data/clauses.ts';
import { CopyButton } from '../components/CopyButton.tsx';

const SEVERITY_BADGE: Record<'HIGH' | 'MEDIUM' | 'LOW', string> = {
  HIGH: 'text-red-800 dark:text-red-300 bg-red-50 dark:bg-red-950/60 border-red-200 dark:border-red-800/80',
  MEDIUM: 'text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800/80',
  LOW: 'text-blue-800 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800/80',
};

export function ClauseGuidePage() {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? getClauseGuideBySlug(slug) : undefined;
  const relatedGuides = slug ? getRelatedClauseGuides(slug, 3) : [];

  useEffect(() => {
    if (!guide) return;

    document.title = `${guide.title} — ClauseGuard`;

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDesc = metaDesc?.getAttribute('content') ?? '';
    if (metaDesc) {
      metaDesc.setAttribute('content', guide.metaDescription);
    }

    // Inject valid FAQPage JSON-LD structured data into <head>
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    };

    const scriptId = 'clauseguard-faq-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(faqSchema).replace(/</g, '\\u003c');
    document.head.appendChild(script);

    return () => {
      if (metaDesc && previousDesc) {
        metaDesc.setAttribute('content', previousDesc);
      }
      const injected = document.getElementById(scriptId);
      if (injected) injected.remove();
    };
  }, [guide]);

  if (!guide) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Clause Guide Not Found</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          We couldn&rsquo;t find a guide matching that URL. Explore all 24 freelance contract trap
          guides or run our instant scanner.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            to="/clauses"
            className="px-4 py-2 text-sm font-semibold text-white dark:text-slate-950 bg-slate-900 dark:bg-emerald-500 rounded-lg hover:bg-slate-800 dark:hover:bg-emerald-400"
          >
            Browse All 24 Clause Guides
          </Link>
          <Link
            to="/"
            className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Back to Scanner
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 dark:text-slate-400">
        <Link to="/" className="inline-flex items-center gap-1.5 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>ClauseGuard Scanner</span>
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <Link to="/clauses" className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
          Clause Guides
        </Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span className="text-slate-800 dark:text-slate-200">{guide.shortTitle}</span>
      </nav>

      {/* Article Header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 font-semibold border rounded-md ${
              SEVERITY_BADGE[guide.severity]
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            {guide.severity} Commercial Risk
          </span>
          <span>{guide.category}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{guide.readTime}</span>
          <span aria-hidden="true">&middot;</span>
          <span>Updated {guide.updatedDate}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50 leading-tight text-balance">
          {guide.title}
        </h1>
      </header>

      {/* 30-Second Summary Box */}
      <section
        aria-labelledby="summary-30s-heading"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-4"
      >
        <h2
          id="summary-30s-heading"
          className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50"
        >
          {guide.summary30s.headline}
        </h2>
        <ul className="space-y-3 text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
          {guide.summary30s.points.map((point, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-1 shrink-0">
                0{idx + 1}.
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Side-by-Side Comparison Table */}
      <section aria-labelledby="comparison-heading" className="space-y-4">
        <h2 id="comparison-heading" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
          Risky Contract Wording vs. Freelancer-Safe Redline
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* Risky Side */}
          <div className="bg-white dark:bg-slate-900 border border-red-200 dark:border-red-900/70 rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-semibold text-red-800 dark:text-red-300 bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800/80 rounded-md">
                  Risky Wording
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">{guide.comparison.riskyTitle}</h3>
              <blockquote className="bg-red-50/50 dark:bg-red-950/30 border border-red-200/70 dark:border-red-800/70 rounded-lg p-4 text-xs sm:text-sm font-mono leading-relaxed text-slate-800 dark:text-red-100">
                &ldquo;{guide.comparison.riskyClause}&rdquo;
              </blockquote>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 pt-1">
                {guide.comparison.riskyNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-red-600 dark:text-red-400 font-bold" aria-hidden="true">&times;</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Safe Redline Side */}
          <div className="bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/70 rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 rounded-md">
                  Freelancer-Safe Redline
                </span>
                <CopyButton
                  text={guide.comparison.safeRedline}
                  label="Copy Safe Redline"
                  ariaLabel={`Copy freelancer-safe redline for ${guide.shortTitle}`}
                />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">{guide.comparison.safeTitle}</h3>
              <blockquote className="bg-emerald-50/40 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/70 rounded-lg p-4 text-xs sm:text-sm font-mono leading-relaxed text-slate-800 dark:text-emerald-100">
                {guide.comparison.safeRedline}
              </blockquote>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 pt-1">
                {guide.comparison.safeNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Quick-Scanner CTA Box */}
      <section
        aria-label={`Scan your contract for ${guide.shortTitle}`}
        className="bg-slate-900 dark:bg-slate-900/90 border border-transparent dark:border-slate-800 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
      >
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold text-emerald-400">
            Zero File Storage &middot; Local Browser PII Redaction
          </p>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Check Your Contract for {guide.shortTitle} &amp; 23 Other Freelance Traps
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Upload your .PDF or .DOCX agreement in seconds. Free preview includes your 0&ndash;100
            Commercial Risk Score and top high-severity finding with ready-to-paste redlines.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
          <Link
            to="/#scanner"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors whitespace-nowrap"
          >
            <span>Scan My PDF / DOCX Now</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/?demo=1"
            className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap"
          >
            Try 1-Click Sample Trap Contract
          </Link>
        </div>
      </section>

      {/* Commercial Context */}
      <section className="space-y-3 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
          {guide.whyItMatters.heading}
        </h2>
        {guide.whyItMatters.paragraphs.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </section>

      {/* Two Ready-to-Copy Negotiation Email Templates */}
      <section aria-labelledby="emails-heading" className="space-y-5">
        <div className="space-y-1">
          <h2 id="emails-heading" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
            Ready-to-Send Client Negotiation Email Templates
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Pick the tone that matches your client relationship and copy it directly into your
            email thread.
          </p>
        </div>

        <div className="space-y-5">
          {guide.negotiationEmails.map((tpl) => (
            <div
              key={tpl.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="space-y-0.5">
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-50">
                    <Mail className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    <span>{tpl.label}</span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Best for: {tpl.audience}</p>
                </div>
                <CopyButton
                  text={`Subject: ${tpl.subject}\n\n${tpl.body}`}
                  label="Copy Email Template"
                  ariaLabel={`Copy ${tpl.label}`}
                />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Subject: <span className="text-slate-900 dark:text-slate-100 font-medium">{tpl.subject}</span>
                </p>
                <pre className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap font-sans leading-relaxed">
                  {tpl.body}
                </pre>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3 Frequently Asked Questions (Visible + FAQPage JSON-LD in <head>) */}
      <section aria-labelledby="faq-heading" className="space-y-4 pt-2">
        <h2 id="faq-heading" className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          {guide.faqs.map((faq, idx) => (
            <div key={idx} className="p-6 space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-50">{faq.question}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Clause Guides (Internal SEO Link Graph) */}
      {relatedGuides.length > 0 && (
        <section aria-labelledby="related-guides-heading" className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between gap-3">
            <h2 id="related-guides-heading" className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50">
              Related Freelance Contract Guides
            </h2>
            <Link
              to="/clauses"
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 whitespace-nowrap"
            >
              View All 24 Guides &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.slug}
                to={`/clauses/${rel.slug}`}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 rounded-xl p-4 space-y-1.5 transition-colors"
              >
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">{rel.category}</div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-50 leading-snug">{rel.shortTitle}</h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
