import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Search } from 'lucide-react';
import {
  CLAUSE_CATEGORIES,
  CLAUSE_GUIDES,
  type ClauseCategory,
} from '../data/clauses.ts';

const SEVERITY_BADGE: Record<'HIGH' | 'MEDIUM' | 'LOW', string> = {
  HIGH: 'bg-red-50 text-red-800 border-red-200',
  MEDIUM: 'bg-amber-50 text-amber-800 border-amber-200',
  LOW: 'bg-blue-50 text-blue-800 border-blue-200',
};

export function ClauseDirectoryPage() {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ClauseCategory>('ALL');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = '24 Freelance Contract Trap Guides, Redlines & Emails — ClauseGuard';
  }, []);

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLAUSE_GUIDES.filter((guide) => {
      if (selectedCategory !== 'ALL' && guide.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        guide.shortTitle.toLowerCase().includes(q) ||
        guide.title.toLowerCase().includes(q) ||
        guide.metaDescription.toLowerCase().includes(q) ||
        guide.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold text-emerald-700">
          24-Point Commercial Risk Library &middot; Copy-Ready Redlines &amp; Emails
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 text-balance">
          Freelance Contract Clause Guides
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Browse every commercial risk ClauseGuard checks across Payment &amp; Cash Flow, IP &amp;
          Ownership, Scope &amp; Termination, and Liability &amp; Restrictions. Each guide includes
          risky wording examples, safe redlines, and polite client negotiation emails.
        </p>
      </header>

      {/* Search & Category Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter clause guides by category"
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All ({CLAUSE_GUIDES.length})
          </button>
          {CLAUSE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === category
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="clause-search-input" className="sr-only">
            Search contract clauses
          </label>
          <input
            id="clause-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search clauses (e.g., kill fee, IP)..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
          />
        </div>
      </div>

      {/* Results Grid */}
      {filteredGuides.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-900">No clause guides match &ldquo;{query}&rdquo;</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('ALL');
            }}
            className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
          >
            Clear search and show all {CLAUSE_GUIDES.length} guides
          </button>
        </div>
      ) : (
        <div
          data-testid="clause-directory-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filteredGuides.map((guide) => (
            <Link
              key={guide.slug}
              to={`/clauses/${guide.slug}`}
              className="group bg-white border border-slate-200 hover:border-slate-400 rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 font-semibold border rounded-md ${
                      SEVERITY_BADGE[guide.severity]
                    }`}
                  >
                    <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                    {guide.severity}
                  </span>
                  <span className="text-slate-500 font-medium truncate">{guide.category}</span>
                </div>
                <h2 className="text-base font-bold text-slate-900 group-hover:text-emerald-800 transition-colors leading-snug">
                  {guide.shortTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {guide.metaDescription}
                </p>
              </div>
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 pt-2 border-t border-slate-100">
                <span>View Safe Redline &amp; Emails</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Scanner CTA */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h2 className="text-xl font-bold tracking-tight text-white">
            Want to Scan Your Contract Against All 24 Traps Automatically?
          </h2>
          <p className="text-sm text-slate-300">
            Upload your .PDF or .DOCX in seconds. Zero file storage, local browser PII redaction,
            and free top-risk preview.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/#scanner"
            className="px-5 py-2.5 text-sm font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors whitespace-nowrap"
          >
            Scan My Contract
          </Link>
          <Link
            to="/?demo=1"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors whitespace-nowrap"
          >
            Try 1-Click Demo
          </Link>
        </div>
      </section>
    </main>
  );
}
