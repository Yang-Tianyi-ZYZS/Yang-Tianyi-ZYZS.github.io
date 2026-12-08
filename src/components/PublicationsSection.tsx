import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FileText,
  Search,
  Star,
} from 'lucide-react';
import {
  PUBLICATIONS,
  formatBiblio,
  generateBibtex,
  isOwnerAuthor,
} from '../data/publications';
import { useLocale } from '../i18n/LocaleContext';

type FilterKey =
  | 'all'
  | 'featured'
  | 'first-author'
  | 'journal'
  | 'conference'
  | 'bcg'
  | 'radar'
  | 'mrept'
  | 'digital-health';

export function PublicationsSection() {
  const { t, pick } = useLocale();
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [query, setQuery] = useState('');
  const [openBibtexId, setOpenBibtexId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filters: { key: FilterKey; label: string; count: number }[] = useMemo(
    () => [
      { key: 'all', label: t.publications.filterAll, count: PUBLICATIONS.length },
      {
        key: 'featured',
        label: t.publications.filterFeatured,
        count: PUBLICATIONS.filter((p) => p.featuredRank !== null).length,
      },
      {
        key: 'first-author',
        label: t.publications.filterFirstAuthor,
        count: PUBLICATIONS.filter((p) => p.isFirstAuthor).length,
      },
      {
        key: 'journal',
        label: t.publications.filterJournal,
        count: PUBLICATIONS.filter((p) => p.type === 'journal').length,
      },
      {
        key: 'conference',
        label: t.publications.filterConference,
        count: PUBLICATIONS.filter((p) => p.type === 'conference').length,
      },
      {
        key: 'bcg',
        label: t.publications.topicBcg,
        count: PUBLICATIONS.filter((p) => p.topic === 'bcg').length,
      },
      {
        key: 'radar',
        label: t.publications.topicRadar,
        count: PUBLICATIONS.filter((p) => p.topic === 'radar').length,
      },
      {
        key: 'mrept',
        label: t.publications.topicMrept,
        count: PUBLICATIONS.filter((p) => p.topic === 'mrept').length,
      },
      {
        key: 'digital-health',
        label: t.publications.topicDigitalHealth,
        count: PUBLICATIONS.filter((p) => p.topic === 'digital-health').length,
      },
    ],
    [t]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      if (activeFilter === 'featured' && pub.featuredRank === null) return false;
      if (activeFilter === 'first-author' && !pub.isFirstAuthor) return false;
      if (activeFilter === 'journal' && pub.type !== 'journal') return false;
      if (activeFilter === 'conference' && pub.type !== 'conference') return false;
      if (
        (activeFilter === 'bcg' ||
          activeFilter === 'radar' ||
          activeFilter === 'mrept' ||
          activeFilter === 'digital-health') &&
        pub.topic !== activeFilter
      ) {
        return false;
      }

      if (!q) return true;
      const haystack = [
        pub.title,
        pub.venue,
        pub.authors.join(' '),
        pub.doi,
        pub.tags.join(' '),
        String(pub.year),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeFilter, query]);

  const handleCopyBibtex = async (id: string, bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section id="publications" className="scroll-mt-20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-semibold tracking-widest text-sky-600 dark:text-sky-400">
              {t.publications.eyebrow}
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl dark:text-slate-50">
              {t.publications.title}
            </h2>
            <p className="text-sm text-slate-600 lg:text-base dark:text-slate-400">
              {t.publications.subtitle}
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.publications.searchPlaceholder}
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-700/90 dark:bg-slate-900/90 dark:text-slate-100 dark:focus:border-emerald-400"
            />
          </div>
        </div>

        {/* Filter Bar: Horizontal swipeable pill scroller on Mobile, clean wrapping bar on Desktop */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div
            className="no-scrollbar -mx-4 flex flex-1 items-center gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0"
            role="tablist"
            aria-label="Filter publications"
          >
            {filters.map((f) => {
              const active = activeFilter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(f.key)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? 'border-emerald-500 bg-emerald-600 text-white shadow-xs dark:border-emerald-400 dark:bg-emerald-400 dark:text-slate-950'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-slate-100'
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                      active
                        ? 'bg-black/15 text-current'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {f.count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="hidden shrink-0 font-mono text-xs text-slate-500 lg:inline dark:text-slate-400">
            {filtered.length} {t.publications.countSuffix}
          </span>
        </div>

        {/* Publication Cards List */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-10 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-400">
            {t.publications.emptyState}
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {filtered.map((pub) => {
              const biblio = formatBiblio(pub);
              const bibtex = generateBibtex(pub);
              const isOpen = openBibtexId === pub.id;
              const isCopied = copiedId === pub.id;

              return (
                <article
                  key={pub.id}
                  className={`rounded-2xl border p-4 transition-colors lg:p-5 ${
                    pub.featuredRank !== null
                      ? 'border-amber-500/35 bg-white dark:border-amber-400/30 dark:bg-slate-900/85'
                      : 'border-slate-200/90 bg-white/95 hover:border-slate-300 dark:border-slate-800/90 dark:bg-slate-900/65 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                    <div className="min-w-0 flex-1">
                      {/* Meta Badges */}
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
                          {pub.year}
                          {pub.month ? `.${String(pub.month).padStart(2, '0')}` : ''}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                            pub.type === 'journal'
                              ? 'bg-sky-500/12 text-sky-700 dark:text-sky-300'
                              : 'bg-violet-500/12 text-violet-700 dark:text-violet-300'
                          }`}
                        >
                          {pub.type === 'journal'
                            ? t.publications.typeJournal
                            : t.publications.typeConference}
                        </span>
                        {pub.featuredRank !== null && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-amber-500/35 bg-amber-500/12 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-amber-700 dark:text-amber-300">
                            <Star className="h-3 w-3 fill-current" />
                            ORCID #{pub.featuredRank}
                          </span>
                        )}
                        {pub.isFirstAuthor && (
                          <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                            {t.featured.firstAuthorBadge}
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="text-sm font-bold leading-snug text-slate-900 lg:text-base dark:text-slate-100">
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-300"
                        >
                          {pub.title}
                        </a>
                      </h3>

                      {/* Authors */}
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {pub.authors.map((author, idx) => (
                          <span key={`${pub.id}-${author}`}>
                            {idx > 0 && ', '}
                            {isOwnerAuthor(author) ? (
                              <strong className="font-semibold text-slate-950 dark:text-emerald-300">
                                {author}
                              </strong>
                            ) : (
                              author
                            )}
                          </span>
                        ))}
                      </p>

                      {/* Venue & Biblio */}
                      <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium italic text-slate-700 dark:text-sky-300/90">
                          {pub.venue}
                        </span>
                        {biblio ? ` · ${biblio}` : ''}
                        <span className="ml-2 font-mono text-[11px] text-slate-400">
                          DOI: {pub.doi}
                        </span>
                      </p>

                      {/* Concise Localized Highlight */}
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {pick(pub.highlight)}
                      </p>
                    </div>

                    {/* Right / Bottom Action Controls */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2 lg:flex-col lg:items-end">
                      <div className="flex items-center gap-1.5">
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>{t.publications.doiLink}</span>
                        </a>

                        {pub.oaUrl && (
                          <a
                            href={pub.oaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            <span>{t.publications.oaLink}</span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => setOpenBibtexId(isOpen ? null : pub.id)}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-sky-500/50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                        >
                          <span>{isOpen ? t.publications.hideBibtex : t.publications.showBibtex}</span>
                          {isOpen ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyBibtex(pub.id, bibtex)}
                        className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-transparent px-2.5 py-1 font-mono text-[11px] font-medium text-slate-500 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:border-slate-800 dark:text-slate-400 dark:hover:text-emerald-300"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                            <span className="text-emerald-600 dark:text-emerald-300">
                              {t.publications.copied}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>{t.publications.copyBibtex}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expandable BibTeX Drawer */}
                  {isOpen && (
                    <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-950 p-3 dark:border-slate-700/80">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-emerald-400">
                          BibTeX
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyBibtex(pub.id, bibtex)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-[10.5px] text-slate-200 hover:border-emerald-400/50 hover:text-emerald-300"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" />
                              <span>{t.publications.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>{t.publications.copyBibtex}</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-200">
                        {bibtex}
                      </pre>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
