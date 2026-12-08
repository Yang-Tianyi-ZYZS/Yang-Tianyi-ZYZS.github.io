import { useState } from 'react';
import { Check, Copy, ExternalLink, FileCheck2, Star } from 'lucide-react';
import {
  FEATURED_PUBLICATIONS,
  formatBiblio,
  generateBibtex,
  isOwnerAuthor,
} from '../data/publications';
import { useLocale } from '../i18n/LocaleContext';

export function FeaturedResearch() {
  const { t, pick } = useLocale();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyBibtex = async (id: string, bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 2000);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  return (
    <section id="featured" className="scroll-mt-20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-8 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold tracking-widest text-amber-600 dark:text-amber-400">
            {t.featured.eyebrow}
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl dark:text-slate-50">
            {t.featured.title}
          </h2>
          <p className="max-w-3xl text-sm text-slate-600 lg:text-base dark:text-slate-400">
            {t.featured.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {FEATURED_PUBLICATIONS.map((pub) => {
            const biblio = formatBiblio(pub);
            const isCopied = copiedId === pub.id;
            return (
              <article
                key={pub.id}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-amber-500/35 bg-white p-5 shadow-md shadow-amber-500/5 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/60 lg:p-6 dark:border-amber-400/30 dark:bg-gradient-to-br dark:from-[#0c1626] dark:via-[#0b1320] dark:to-[#111927]"
              >
                {/* Top accent shimmer line */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-amber-400 via-emerald-400 to-sky-400" />

                <div>
                  {/* Badges Row */}
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      <Star className="h-3 w-3 fill-current" />
                      {t.featured.orcidStarBadge} #{pub.featuredRank}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      {t.featured.firstAuthorBadge}
                    </span>
                    <span className="ml-auto font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {pub.year}
                      {pub.month ? `.${String(pub.month).padStart(2, '0')}` : ''}
                    </span>
                  </div>

                  {/* Paper Title (verbatim English academic title) */}
                  <h3 className="text-base font-bold leading-snug text-slate-900 lg:text-lg dark:text-slate-50">
                    <a
                      href={`https://doi.org/${pub.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-300"
                    >
                      {pub.title}
                    </a>
                  </h3>

                  {/* Authors with owner bolded */}
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 lg:text-sm dark:text-slate-300">
                    {pub.authors.map((author, idx) => (
                      <span key={`${pub.id}-${author}`}>
                        {idx > 0 && ', '}
                        {isOwnerAuthor(author) ? (
                          <strong className="font-semibold text-slate-950 underline decoration-emerald-500/60 decoration-2 underline-offset-2 dark:text-emerald-300">
                            {author}
                          </strong>
                        ) : (
                          author
                        )}
                      </span>
                    ))}
                  </p>

                  {/* Venue */}
                  <p className="mt-2 text-xs font-medium text-sky-700 dark:text-sky-300">
                    <span className="italic">{pub.venue}</span>
                    {biblio ? ` · ${biblio}` : ''}
                  </p>

                  {/* Localized 1-line highlight */}
                  <p className="mt-3 rounded-xl border border-slate-200/80 bg-slate-50/90 p-3 text-xs leading-relaxed text-slate-700 lg:text-sm dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
                    {pick(pub.highlight)}
                  </p>

                  {/* Tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {pub.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10.5px] text-slate-600 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-3.5 dark:border-slate-800/80">
                  <a
                    href={`https://doi.org/${pub.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-emerald-600 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{t.featured.viewDoi}</span>
                  </a>

                  {pub.oaUrl && (
                    <a
                      href={pub.oaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                    >
                      <FileCheck2 className="h-3.5 w-3.5" />
                      <span>{t.featured.openAccess}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopyBibtex(pub.id, generateBibtex(pub))}
                    className="ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>{t.featured.copiedBibtex}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.featured.copyBibtex}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
