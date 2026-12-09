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

              return (
                <article
                  key={entry.id}
                  className={`group relative rounded-2xl border p-5 transition-all ${
                    isNankai
                      ? 'border-amber-500/50 bg-gradient-to-br from-amber-50/90 via-white to-violet-50/70 shadow-md shadow-amber-500/10 dark:border-amber-400/45 dark:from-amber-950/35 dark:via-[#111728] dark:to-violet-950/35'
                      : isCurrent
                        ? 'border-emerald-500/45 bg-white shadow-sm dark:border-emerald-400/40 dark:bg-slate-900/85'
                        : 'border-slate-200/90 bg-white/95 dark:border-slate-800/90 dark:bg-slate-900/65'
                  }`}
                >
                  {/* Timeline Node Dot (kept outside clipped emblem wrapper so it aligns cleanly on spine) */}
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

                  {/* Subtle Semi-Transparent Official School Emblem Watermark on Right Side */}
                  {entry.emblem && (
                    <div
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
                      aria-hidden="true"
                    >
                      <img
                        src={entry.emblem}
                        alt=""
                        loading="lazy"
                        className="absolute -right-2 top-1/2 h-20 w-20 -translate-y-1/2 select-none object-contain opacity-[0.2] transition-opacity duration-300 group-hover:opacity-[0.34] sm:right-5 sm:h-24 sm:w-24 lg:right-36 lg:h-28 lg:w-28 dark:opacity-[0.3] dark:group-hover:opacity-[0.44]"
                      />
                    </div>
                  )}

                  <div className="relative z-10 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 pr-16 sm:pr-28 lg:pr-44">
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

                      {/* Institution Title */}
                      <h3
                        className={`text-lg font-bold tracking-tight ${
                          isNankai
                            ? 'text-amber-950 dark:text-amber-200'
                            : 'text-slate-900 dark:text-slate-50'
                        }`}
                      >
                        {pick(entry.institution)}
                      </h3>

                      {/* Major + Degree / Role */}
                      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {pick(entry.role)}
                      </p>

                      {/* Complete Official Faculty / School Name */}
                      {entry.department && (
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {pick(entry.department)}
                        </p>
                      )}
                    </div>

                    {/* Right Meta Column: Location & External Link */}
                    <div className="relative z-10 flex shrink-0 flex-wrap items-center gap-3 sm:flex-col sm:items-end">
                      {entry.location && (
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                          <MapPin className="h-3.5 w-3.5" />
                          {pick(entry.location)}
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
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Special proud milestone note */}
                  {entry.note && (
                    <p className="relative z-10 mt-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.08] px-3.5 py-2.5 text-xs font-medium leading-relaxed text-amber-900 sm:mr-28 lg:mr-44 dark:border-amber-400/25 dark:bg-amber-400/[0.08] dark:text-amber-200/95">
                      {pick(entry.note)}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
