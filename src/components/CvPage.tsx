import { ArrowLeft, Award, ExternalLink, Moon, Printer, Star, Sun } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/education';
import { PROFILE, RESEARCH_AREAS, SOCIAL_LINKS } from '../data/profile';
import {
  FEATURED_PUBLICATIONS,
  PUBLICATIONS,
  formatBiblio,
  isOwnerAuthor,
} from '../data/publications';
import { useLocale } from '../i18n/LocaleContext';
import { useTheme } from '../theme/ThemeContext';
import type { Locale } from '../types';
import { MonogramAvatar } from './MonogramAvatar';
import { SocialGlyph } from './SocialIcons';

interface CvPageProps {
  onBackHome: () => void;
}

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: '日本語' },
];

export function CvPage({ onBackHome }: CvPageProps) {
  const { locale, setLocale, t, pick } = useLocale();
  const { theme, toggleTheme } = useTheme();

  const employment = TIMELINE_ENTRIES.filter((e) => e.category === 'employment');
  const education = TIMELINE_ENTRIES.filter((e) => e.category === 'education');
  const journals = PUBLICATIONS.filter((p) => p.type === 'journal');
  const conferences = PUBLICATIONS.filter((p) => p.type === 'conference');

  return (
    <div className="min-h-screen pb-16">
      {/* Sticky Control Bar (hidden on print) */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/85 dark:bg-[#060b12]/90">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-2 px-4 sm:px-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.cv.backHome}</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Trilingual Switcher */}
            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-900">
              {LOCALES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLocale(item.code)}
                  className={`cursor-pointer rounded-md px-2 py-1 text-[11px] font-semibold transition-all ${
                    locale === item.code
                      ? 'bg-white text-emerald-700 shadow-xs dark:bg-emerald-400/20 dark:text-emerald-300'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.theme.toLight : t.theme.toDark}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.cv.printPdf}</span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>
      </header>

      {/* Formal Printable Academic CV Document */}
      <main className="mx-auto max-w-4xl px-4 pt-8 sm:px-6">
        <div className="cv-print-sheet rounded-2xl border border-slate-200/90 bg-white p-6 shadow-lg sm:p-10 dark:border-slate-800 dark:bg-[#0b1320]">
          {/* CV Header with Portrait Photo */}
          <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <MonogramAvatar size="cv" />
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-emerald-600 dark:text-emerald-400">
                    {t.cv.eyebrow}
                  </span>
                  <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
                    {pick(PROFILE.name)}
                  </h1>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {pick(PROFILE.affiliation)}
                  </p>
                  <p className="cv-print-muted mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {pick(PROFILE.role)} · {pick(PROFILE.location)}
                  </p>
                </div>
              </div>

              {/* Compact Contact & Academic Links */}
              <div className="flex flex-col items-start gap-1.5 font-mono text-xs sm:items-end">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.key}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-300"
                  >
                    <SocialGlyph icon={link.key} className="h-3.5 w-3.5 shrink-0" />
                    <span>{link.value}</span>
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {pick(PROFILE.bio)}
            </p>
          </div>

          {/* Research Focus (ordered CH-01..CH-04: BCG -> Radar -> Dementia Care -> MREPT) */}
          <section className="cv-print-section mt-7">
            <h2 className="border-b border-slate-200 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-emerald-700 dark:border-slate-800 dark:text-emerald-300">
              {t.cv.sectionResearch}
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {RESEARCH_AREAS.map((area) => (
                <div
                  key={area.id}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      {area.code}
                    </span>
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      {pick(area.title)}
                    </div>
                  </div>
                  <p className="cv-print-muted mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {pick(area.summary)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Employment */}
          <section className="cv-print-section mt-7">
            <h2 className="border-b border-slate-200 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-emerald-700 dark:border-slate-800 dark:text-emerald-300">
              {t.cv.sectionEmployment}
            </h2>
            <div className="mt-3 flex flex-col gap-3">
              {employment.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {pick(item.institution)}
                      {item.department ? ` — ${pick(item.department)}` : ''}
                    </div>
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {pick(item.role)}
                    </div>
                  </div>
                  <div className="cv-print-muted shrink-0 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {pick(item.period)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education (with major prefixes, full official faculty names & Nankai High School) */}
          <section className="cv-print-section mt-7">
            <h2 className="border-b border-slate-200 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-emerald-700 dark:border-slate-800 dark:text-emerald-300">
              {t.cv.sectionEducation}
            </h2>
            <div className="mt-3 flex flex-col gap-3.5">
              {education.map((item) => {
                const isNankai = item.highlight === 'nankai';
                const motto = item.motto ?? item.note;
                return (
                  <div
                    key={item.id}
                    className={`flex flex-col justify-between gap-1 rounded-xl sm:flex-row sm:items-baseline ${
                      isNankai
                        ? 'border border-amber-500/35 bg-amber-50/70 p-3 dark:border-amber-400/30 dark:bg-amber-950/25'
                        : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                        <span>{pick(item.institution)}</span>
                        {motto && (
                          <span
                            className={`text-xs font-medium ${
                              isNankai
                                ? 'text-amber-900 dark:text-amber-200/95'
                                : item.id.startsWith('seu')
                                  ? 'text-[#1B5E32] dark:text-[#9DDBB0]'
                                  : 'text-[#7E1B2D] dark:text-[#F0B4C0]'
                            }`}
                          >
                            {pick(motto)}
                          </span>
                        )}
                        {!isNankai && (
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                            {pick(item.role)}
                          </span>
                        )}
                        {isNankai && item.badge && (
                          <span className="cv-print-badge inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                            <Award className="h-3 w-3" />
                            {pick(item.badge)}
                          </span>
                        )}
                      </div>
                      {item.department && (
                        <div className="cv-print-muted mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {pick(item.department)}
                        </div>
                      )}
                    </div>
                    <div className="cv-print-muted shrink-0 font-mono text-xs text-slate-500 dark:text-slate-400">
                      {pick(item.period)}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Featured / Starred Publications (no ORCID prefix) */}
          <section className="cv-print-section mt-7">
            <h2 className="border-b border-slate-200 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-amber-700 dark:border-slate-800 dark:text-amber-300">
              {t.cv.sectionFeatured}
            </h2>
            <ol className="mt-3 flex flex-col gap-3">
              {FEATURED_PUBLICATIONS.map((pub) => (
                <li
                  key={pub.id}
                  className="rounded-xl border border-amber-500/25 bg-amber-50/40 p-3 text-xs leading-relaxed dark:border-amber-400/25 dark:bg-amber-950/20"
                >
                  <div className="flex items-start gap-2">
                    <Star className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-amber-500 text-amber-500" />
                    <div>
                      <div className="font-bold text-slate-900 dark:text-slate-100">{pub.title}</div>
                      <div className="mt-0.5 text-slate-600 dark:text-slate-300">
                        {pub.authors.map((a, idx) => (
                          <span key={`${pub.id}-${a}`}>
                            {idx > 0 && ', '}
                            {isOwnerAuthor(a) ? (
                              <strong className="font-semibold text-slate-950 dark:text-emerald-300">
                                {a}
                              </strong>
                            ) : (
                              a
                            )}
                          </span>
                        ))}
                      </div>
                      <div className="cv-print-muted mt-0.5 text-slate-500 dark:text-slate-400">
                        <span className="italic">{pub.venue}</span>, {pub.year}
                        {formatBiblio(pub) ? `, ${formatBiblio(pub)}` : ''}. DOI:{' '}
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline"
                        >
                          {pub.doi}
                        </a>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Peer-Reviewed Journal Articles */}
          <section className="mt-7">
            <h2 className="border-b border-slate-200 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-emerald-700 dark:border-slate-800 dark:text-emerald-300">
              {t.cv.sectionJournals} ({journals.length})
            </h2>
            <ol className="mt-3 flex flex-col gap-2.5">
              {journals.map((pub, idx) => (
                <li key={pub.id} className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="mr-1.5 font-mono font-semibold text-slate-400">
                    [J{journals.length - idx}]
                  </span>
                  {pub.authors.map((a, i) => (
                    <span key={`${pub.id}-${a}`}>
                      {i > 0 && ', '}
                      {isOwnerAuthor(a) ? (
                        <strong className="font-semibold text-slate-950 dark:text-emerald-300">
                          {a}
                        </strong>
                      ) : (
                        a
                      )}
                    </span>
                  ))}
                  . &ldquo;{pub.title}.&rdquo;{' '}
                  <span className="italic font-medium">{pub.venue}</span>
                  {formatBiblio(pub) ? `, ${formatBiblio(pub)}` : ''}, {pub.year}.{' '}
                  <a
                    href={`https://doi.org/${pub.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-[11px] text-sky-700 hover:underline dark:text-sky-300"
                  >
                    <span>doi:{pub.doi}</span>
                    <ExternalLink className="no-print h-2.5 w-2.5" />
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* Conference Proceedings */}
          <section className="mt-7">
            <h2 className="border-b border-slate-200 pb-1.5 font-mono text-xs font-bold uppercase tracking-widest text-emerald-700 dark:border-slate-800 dark:text-emerald-300">
              {t.cv.sectionConferences} ({conferences.length})
            </h2>
            <ol className="mt-3 flex flex-col gap-2.5">
              {conferences.map((pub, idx) => (
                <li key={pub.id} className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="mr-1.5 font-mono font-semibold text-slate-400">
                    [C{conferences.length - idx}]
                  </span>
                  {pub.authors.map((a, i) => (
                    <span key={`${pub.id}-${a}`}>
                      {i > 0 && ', '}
                      {isOwnerAuthor(a) ? (
                        <strong className="font-semibold text-slate-950 dark:text-emerald-300">
                          {a}
                        </strong>
                      ) : (
                        a
                      )}
                    </span>
                  ))}
                  . &ldquo;{pub.title}.&rdquo;{' '}
                  <span className="italic font-medium">{pub.venue}</span>
                  {formatBiblio(pub) ? `, ${formatBiblio(pub)}` : ''}, {pub.year}.{' '}
                  <a
                    href={`https://doi.org/${pub.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-[11px] text-sky-700 hover:underline dark:text-sky-300"
                  >
                    <span>doi:{pub.doi}</span>
                    <ExternalLink className="no-print h-2.5 w-2.5" />
                  </a>
                </li>
              ))}
            </ol>
          </section>

          {/* Clean Footer (no ORCID data-source disclaimer) */}
          <div className="cv-print-muted mt-8 flex items-center justify-between border-t border-slate-200 pt-4 font-mono text-[11px] text-slate-400 dark:border-slate-800">
            <span>{t.cv.footerLine}</span>
            <span>{PROFILE.email}</span>
          </div>
        </div>
      </main>
    </div>
  );
}
