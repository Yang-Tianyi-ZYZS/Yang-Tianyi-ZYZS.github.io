import { useCallback, useEffect, useState } from 'react';
import { Activity, ArrowRight, Crosshair, FileText, Pause, Play, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useLocale } from '../i18n/LocaleContext';
import { BcgMonitorCanvas, type TelemetrySnapshot } from './BcgMonitorCanvas';
import { MonogramAvatar } from './MonogramAvatar';
import { SocialIconRow } from './SocialIcons';

interface MobileMonitorHeroProps {
  onOpenCv: () => void;
}

export function MobileMonitorHero({ onOpenCv }: MobileMonitorHeroProps) {
  const { t, pick } = useLocale();
  const [frozen, setFrozen] = useState(false);
  const [showMarkers, setShowMarkers] = useState(true);
  const [replayTrigger, setReplayTrigger] = useState(0);
  const [pulseActive, setPulseActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [telemetry, setTelemetry] = useState<TelemetrySnapshot>({
    bpm: 68,
    jjMs: 882,
    sbp: 118,
    dbp: 76,
    sqi: 98.4,
    beatCount: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleJPeakPulse = useCallback(() => {
    setPulseActive(true);
    window.setTimeout(() => setPulseActive(false), 300);
  }, []);

  const handleReplay = () => {
    setFrozen(false);
    setReplayTrigger((n) => n + 1);
  };

  return (
    <section
      id="monitor"
      className="block px-4 pt-16 pb-8 lg:hidden"
      aria-label="Mobile BCG Medical Monitor Hero"
    >
      <div className="mx-auto flex max-w-lg flex-col gap-3.5">
        {/* Compact Identity Header Card */}
        <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/90 p-3.5 shadow-sm dark:border-slate-800/90 dark:bg-slate-900/75">
          <MonogramAvatar size="sm" />
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">
              {pick(PROFILE.name)}
            </h1>
            <p className="mt-0.5 text-[11px] font-medium leading-snug text-emerald-700 dark:text-emerald-300">
              {pick(PROFILE.affiliation)}
            </p>
            <p className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
              {pick(PROFILE.role)} · {pick(PROFILE.location)}
            </p>
          </div>
        </div>

        {/* Dedicated Compact Vertical Single-Channel BCG Monitor Card */}
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#07101c] p-3 text-slate-100 shadow-xl ring-1 ring-emerald-500/20">
          {/* Status Row */}
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-emerald-300">
              <Activity className="h-3.5 w-3.5" />
              <span>BCG MONITOR</span>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                frozen
                  ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                  : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  frozen
                    ? 'bg-amber-400'
                    : pulseActive
                      ? 'scale-125 bg-emerald-300'
                      : 'bg-emerald-400'
                }`}
              />
              {frozen ? t.hero.pausedBadge : t.hero.liveBadge}
            </span>
          </div>

          {/* Crisp Single-Channel High-Contrast BCG Canvas */}
          <BcgMonitorCanvas
            mode="mobile"
            dualChannel={false}
            showMarkers={showMarkers}
            frozen={frozen}
            replayTrigger={replayTrigger}
            reducedMotion={reducedMotion}
            onTelemetry={setTelemetry}
            onJPeakPulse={handleJPeakPulse}
            channelBcgLabel={t.hero.channelBcg}
            channelBpLabel={t.hero.channelBp}
          />

          {/* Compact 2-Row Telemetry Strip: Featured SBP/DBP + HR on top, J-J INT & SQI below */}
          <div className="mt-2.5 flex flex-col gap-1.5 font-mono">
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-5 rounded-lg border border-emerald-500/25 bg-[#050c16] px-2.5 py-1.5">
                <div className="text-[9px] uppercase text-emerald-400/80">HR</div>
                <div className="mt-0.5 text-base font-bold leading-none tabular-nums text-emerald-300">
                  {telemetry.bpm}{' '}
                  <span className="text-[9px] font-normal text-emerald-400/75">BPM</span>
                </div>
              </div>
              <div className="col-span-7 rounded-lg border border-sky-400/40 bg-gradient-to-r from-sky-950/50 to-[#050c16] px-2.5 py-1.5">
                <div className="flex items-center justify-between text-[9px] text-sky-300">
                  <span className="font-semibold">
                    SBP / DBP · {t.hero.metricBp}
                  </span>
                </div>
                <div className="mt-0.5 flex items-baseline gap-1 text-base font-bold leading-none tabular-nums">
                  <span className="text-sky-200">{telemetry.sbp}</span>
                  <span className="text-xs font-normal text-slate-500">/</span>
                  <span className="text-indigo-200">{telemetry.dbp}</span>
                  <span className="ml-0.5 text-[9px] font-normal text-sky-400/80">mmHg</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#050c16] px-2.5 py-1">
                <span className="text-[9px] uppercase text-slate-400">J-J INT</span>
                <span className="text-xs font-bold tabular-nums text-slate-200">
                  {telemetry.jjMs} <span className="text-[9px] font-normal text-slate-400">ms</span>
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-amber-500/20 bg-[#050c16] px-2.5 py-1">
                <span className="text-[9px] uppercase text-amber-400/80">SQI</span>
                <span className="text-xs font-bold tabular-nums text-amber-300">
                  {telemetry.sqi}
                  <span className="text-[9px] font-normal text-amber-400/75">%</span>
                </span>
              </div>
            </div>
          </div>

          {/* Touch-Friendly Large-Hit-Target Controls */}
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => setFrozen((v) => !v)}
              className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1 rounded-xl border px-2 font-mono text-[11px] font-medium transition-colors ${
                frozen
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                  : 'border-slate-700 bg-slate-900 text-slate-200 active:bg-slate-800'
              }`}
            >
              {frozen ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span>{frozen ? t.hero.ctrlResume : t.hero.ctrlFreeze}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowMarkers((v) => !v)}
              className={`inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1 rounded-xl border px-2 font-mono text-[11px] font-medium transition-colors ${
                showMarkers
                  ? 'border-amber-400/50 bg-amber-500/15 text-amber-200'
                  : 'border-slate-700 bg-slate-900 text-slate-400'
              }`}
            >
              <Crosshair className="h-3.5 w-3.5" />
              <span>H-I-J-K-L</span>
            </button>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-2 font-mono text-[11px] font-medium text-slate-200 active:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.hero.ctrlReplay}</span>
            </button>
          </div>
        </div>

        {/* Concise Bio + Icon Links + Primary CTAs (fits cleanly above the fold) */}
        <p className="px-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {pick(PROFILE.bio)}
        </p>

        <div className="flex items-center justify-between gap-2">
          <SocialIconRow size="sm" />
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-0.5">
          <a
            href="#featured"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-xs font-semibold text-white shadow-sm dark:bg-emerald-400 dark:text-slate-950"
          >
            <span>{t.hero.ctaFeatured}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{t.nav.cv}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
