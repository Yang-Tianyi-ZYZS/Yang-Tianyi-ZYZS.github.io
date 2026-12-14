import { HeartPulse, Magnet, Radio } from 'lucide-react';
import { DigitalHealthIcon } from './SiteIcons';
import { PROFILE, RESEARCH_AREAS } from '../data/profile';
import { useLocale } from '../i18n/LocaleContext';
import type { ResearchTopic } from '../types';

function TopicIcon({ id }: { id: ResearchTopic }) {
  switch (id) {
    case 'bcg':
      return <HeartPulse className="h-5 w-5" />;
    case 'radar':
      return <Radio className="h-5 w-5" />;
    case 'mrept':
      return <Magnet className="h-5 w-5" />;
    default:
      return <DigitalHealthIcon className="h-5 w-5" />;
  }
}

export function AboutSection() {
  const { t, pick } = useLocale();

  return (
    <section id="about" className="scroll-mt-20 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-8 flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 dark:text-emerald-400">
            {t.about.eyebrow}
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 lg:text-3xl dark:text-slate-50">
            {t.about.title}
          </h2>
          <p className="max-w-3xl text-sm text-slate-600 lg:text-base dark:text-slate-400">
            {t.about.subtitle}
          </p>
        </div>

        {/* Highlight Bio Statement Banner */}
        <div className="mb-8 rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-emerald-500/[0.07] via-white to-sky-500/[0.06] p-5 shadow-xs lg:p-6 dark:from-emerald-500/[0.08] dark:via-slate-900/80 dark:to-sky-500/[0.08]">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-base font-medium leading-relaxed text-slate-800 lg:text-lg dark:text-slate-100">
                {pick(PROFILE.bio)}
              </p>
              <p className="mt-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                {pick(PROFILE.affiliation)} · {pick(PROFILE.role)}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {PROFILE.skills.map((skill) => (
                <span
                  key={skill.en}
                  className="rounded-lg border border-slate-200 bg-white/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/90 dark:text-emerald-300"
                >
                  {pick(skill)}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Research Channels Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {RESEARCH_AREAS.map((area, idx) => {
            const isPrimary = idx === 0;
            return (
              <article
                key={area.id}
                className={`group rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                  isPrimary
                    ? 'border-emerald-500/40 bg-white shadow-sm hover:shadow-emerald-500/10 dark:border-emerald-400/35 dark:bg-slate-900/80'
                    : 'border-slate-200/90 bg-white/90 hover:border-sky-400/50 dark:border-slate-800/90 dark:bg-slate-900/60 dark:hover:border-sky-400/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isPrimary
                          ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-600 dark:text-emerald-300'
                          : 'border-sky-500/25 bg-sky-500/10 text-sky-600 dark:text-sky-300'
                      }`}
                    >
                      <TopicIcon id={area.id} />
                    </span>
                    <div>
                      <span className="font-mono text-[10px] font-semibold tracking-wider text-slate-400">
                        {area.code}
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                        {pick(area.title)}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pick(area.summary)}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {area.keywords.map((kw) => (
                    <span
                      key={kw.en}
                      className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:bg-slate-800/90 dark:text-slate-300"
                    >
                      {pick(kw)}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
