import { Award, Briefcase, ExternalLink, GraduationCap, MapPin } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/education';
import { useLocale } from '../i18n/LocaleContext';

export function TimelineSection() {
  const { t, pick } = useLocale();

  return (
    <section id="timeline" className="scroll-mt-20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-8 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 dark:text-emerald-400">
            {t.timeline.eyebrow}
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl dark:text-slate-50">
            {t.timeline.title}
          </h2>
          <p className="max-w-3xl text-sm text-slate-600 lg:text-base dark:text-slate-400">
            {t.timeline.subtitle}
          </p>
        </div>

        {/* Vertical Timeline Track */}
        <div className="relative pl-6 lg:pl-10">
          {/* Glowing vertical spine */}
          <div
            className="absolute bottom-2 left-2.5 top-2 w-0.5 bg-gradient-to-b from-emerald-500 via-sky-500/60 to-amber-500 lg:left-4"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-5">
            {TIMELINE_ENTRIES.map((entry) => {
              const isCurrent = entry.highlight === 'current';
              const isNankai = entry.highlight === 'nankai';
              const motto = entry.motto ?? entry.note;

              return (
                <article
                  key={entry.id}
                  className={`relative rounded-2xl border p-5 transition-all ${
                    isNankai
                      ? 'border-amber-500/50 bg-gradient-to-br from-amber-50/90 via-white to-violet-50/70 shadow-md shadow-amber-500/10 dark:border-amber-400/45 dark:from-amber-950/35 dark:via-[#111728] dark:to-violet-950/35'
                      : isCurrent
                        ? 'border-emerald-500/45 bg-white shadow-sm dark:border-emerald-400/40 dark:bg-slate-900/85'
                        : 'border-slate-200/90 bg-white/95 dark:border-slate-800/90 dark:bg-slate-900/65'
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <span
                    className={`absolute -left-[22px] top-6 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 lg:-left-[32px] ${
                      isNankai
                        ? 'border-amber-400 bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.7)]'
                        : isCurrent
                          ? 'border-emerald-300 bg-emerald-500 shadow-[0_0_12px_rgba(0,245,184,0.7)]'
                          : 'border-sky-400/80 bg-white dark:bg-slate-950'
                    }`}
                    aria-hidden="true"
                  />

                  {/* Collision-Free Flex Card Layout: Left Text Column | Right Emblem + Meta */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    {/* Left Content Column (always cleanly bounded, never collides with emblem) */}
                    <div className="min-w-0 flex-1">
                      {/* Category & Special Milestone Badge */}
                      <div className="mb-1.5 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                            isNankai
                              ? 'border border-amber-500/40 bg-amber-500/15 text-amber-800 dark:text-amber-300'
                              : entry.category === 'employment'
                                ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                                : 'bg-sky-500/12 text-sky-700 dark:text-sky-300'
                          }`}
                        >
                          {isNankai ? (
                            <Award className="h-3 w-3" />
                          ) : entry.category === 'employment' ? (
                            <Briefcase className="h-3 w-3" />
                          ) : (
                            <GraduationCap className="h-3 w-3" />
                          )}
                          <span>
                            {entry.badge
                              ? pick(entry.badge)
                              : entry.category === 'employment'
                                ? t.timeline.employmentTag
                                : t.timeline.educationTag}
                          </span>
                        </span>

                        <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                          {pick(entry.period)}
                        </span>
                      </div>

                      {/* Institution, then motto, then degree or post. Department stays on the next line. */}
                      <h3 className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <span
                          className={`text-lg font-bold tracking-tight ${
                            isNankai
                              ? 'text-amber-950 dark:text-amber-200'
                              : 'text-slate-900 dark:text-slate-50'
                          }`}
                        >
                          {pick(entry.institution)}
                        </span>
                        {motto && (
                          <span
                            className={`text-sm font-medium leading-snug ${
                              isNankai
                                ? 'text-amber-900 dark:text-amber-200/95'
                                : entry.id.startsWith('seu')
                                  ? 'text-[#1B5E32] dark:text-[#9DDBB0]'
                                  : 'text-[#7E1B2D] dark:text-[#F0B4C0]'
                            }`}
                          >
                            {pick(motto)}
                          </span>
                        )}
                        {!isNankai && (
                          <span className="text-sm font-semibold leading-snug text-slate-800 dark:text-slate-200">
                            {pick(entry.role)}
                          </span>
                        )}
                      </h3>

                      {/* Complete Official Faculty / School Name */}
                      {entry.department && (
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {pick(entry.department)}
                        </p>
                      )}
                    </div>

                    {/* Right Column: Opaque emblem + location and link */}
                    <div className="flex shrink-0 items-center justify-between gap-4 border-t border-slate-200/70 pt-3 sm:justify-end sm:gap-6 sm:border-t-0 sm:pt-0 dark:border-slate-800/70">
                      {entry.emblem && (
                        <div
                          className="flex h-14 w-24 shrink-0 items-center justify-center sm:h-20 sm:w-28 lg:h-22 lg:w-32"
                          aria-hidden="true"
                        >
                          <img
                            src={entry.emblem}
                            alt=""
                            loading="lazy"
                            className="max-h-full max-w-full select-none object-contain"
                          />
                        </div>
                      )}

                      {(entry.location || entry.url) && (
                        <div className="flex shrink-0 flex-col items-end gap-1.5 sm:w-32">
                          {entry.location && (
                            <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                              <MapPin className="h-3.5 w-3.5 shrink-0" />
                              <span>{pick(entry.location)}</span>
                            </span>
                          )}
                          {entry.url && (
                            <a
                              href={entry.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-xs font-medium text-emerald-700 hover:underline dark:text-emerald-300"
                            >
                              <span>{t.timeline.visitLink}</span>
                              <ExternalLink className="h-3 w-3 shrink-0" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
