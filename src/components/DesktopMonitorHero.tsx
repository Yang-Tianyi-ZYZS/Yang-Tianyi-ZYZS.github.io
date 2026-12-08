import { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Crosshair,
  FileText,
  Layers,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PUBLICATIONS } from '../data/publications';
import { useLocale } from '../i18n/LocaleContext';
import { BcgMonitorCanvas, type TelemetrySnapshot } from './BcgMonitorCanvas';
import { MonogramAvatar } from './MonogramAvatar';
import { SocialIconRow } from './SocialIcons';

interface DesktopMonitorHeroProps {
  onOpenCv: () => void;
}

export function DesktopMonitorHero({ onOpenCv }: DesktopMonitorHeroProps) {
  const { t, pick } = useLocale();
  const [frozen, setFrozen] = useState(false);
  const [showMarkers, setShowMarkers] = useState(true);
  const [dualChannel, setDualChannel] = useState(true);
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
    window.setTimeout(() => setPulseActive(false), 320);
  }, []);

  const handleReplay = () => {
    setFrozen(false);
    setReplayTrigger((n) => n + 1);
  };

  return (
    <section
      id="monitor"
      className="relative hidden pt-24 pb-16 lg:block"
      aria-label="Desktop BCG Medical Monitor Hero"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-12 items-center gap-8">
          {/* Left Identity Column (~38% -> 5 cols) */}
          <div className="col-span-5 flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <MonogramAvatar size="lg" />
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  ORCID · {PROFILE.orcidId}
                </div>
                <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 xl:text-4xl dark:text-slate-50">
                  {pick(PROFILE.name)}
                </h1>
                <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {pick(PROFILE.secondaryName)}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/90 bg-white/85 p-4 shadow-sm backdrop-blur-sm dark:border-slate-800/90 dark:bg-slate-900/65">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {pick(PROFILE.affiliation)}
              </p>
              <p className="mt-0.5 text-xs text-emerald-700 dark:text-emerald-300/90">
                {pick(PROFILE.role)} · {pick(PROFILE.location)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pick(PROFILE.bio)}
              </p>
            </div>

            {/* Social Icon Hyperlinks */}
            <div className="flex flex-col gap-2">
              <SocialIconRow size="md" />
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#featured"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition-all hover:bg-emerald-500 dark:bg-emerald-400 dark:text-slate-950 dark:shadow-emerald-400/20 dark:hover:bg-emerald-300"
              >
                <span>{t.hero.ctaFeatured}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-500/60 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
              >
                <FileText className="h-4 w-4" />
                <span>{t.hero.ctaCv}</span>
              </button>
            </div>
          </div>

          {/* Right Multi-Channel Medical Monitor HUD (~62% -> 7 cols) */}
          <div className="col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-800/90 bg-[#07101c] p-4 text-slate-100 shadow-2xl shadow-slate-950/50 ring-1 ring-emerald-500/15">
              {/* Monitor Bezel Top Status Bar */}
              <div className="mb-3 flex items-center justify-between gap-3 border-b border-slate-800/80 pb-2.5">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex h-6 w-6 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-400">
                    <Activity className="h-3.5 w-3.5" />
                    {pulseActive && !frozen && (
                      <span className="animate-pulse-j absolute inset-0 rounded-md border border-emerald-400" />
                    )}
                  </div>
                  <span className="font-mono text-xs font-semibold tracking-wider text-slate-100">
                    BCG-TELEMETRY // ICU-HUD v2.6
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      frozen
                        ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                        : reducedMotion && replayTrigger === 0
                          ? 'border-sky-500/40 bg-sky-500/15 text-sky-300'
                          : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        frozen
                          ? 'bg-amber-400'
                          : reducedMotion && replayTrigger === 0
                            ? 'bg-sky-400'
                            : 'animate-pulse bg-emerald-400'
                      }`}
                    />
                    {frozen
                      ? t.hero.pausedBadge
                      : reducedMotion && replayTrigger === 0
                        ? t.hero.staticBadge
                        : t.hero.liveBadge}
                  </span>
                </div>
              </div>

              {/* Main Monitor Body: Oscilloscope Canvas + Right Vital Telemetry Column */}
              <div className="grid grid-cols-12 gap-3.5">
                <div className="col-span-9">
                  <BcgMonitorCanvas
                    mode="desktop"
                    dualChannel={dualChannel}
                    showMarkers={showMarkers}
                    frozen={frozen}
                    replayTrigger={replayTrigger}
                    reducedMotion={reducedMotion}
                    onTelemetry={setTelemetry}
                    onJPeakPulse={handleJPeakPulse}
                    channelBcgLabel={t.hero.channelBcg}
                    channelBpLabel={t.hero.channelBp}
                  />
                </div>

                {/* Right Side Telemetry Vitals Column */}
                <div className="col-span-3 flex h-[325px] flex-col justify-between gap-2">
                  {/* Heart Rate */}
                  <div className="rounded-xl border border-emerald-500/25 bg-[#050c16] px-2.5 py-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9.5px] uppercase tracking-wider text-emerald-400/85">
                        {t.hero.metricHr}
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-transform duration-150 ${
                          pulseActive && !frozen
                            ? 'scale-125 bg-emerald-300 shadow-[0_0_8px_#00F5B8]'
                            : 'bg-emerald-500/40'
                        }`}
                      />
                    </div>
                    <div className="mt-0.5 flex items-baseline gap-1 font-mono">
                      <span className="text-2xl font-bold leading-none tabular-nums text-emerald-300">
                        {telemetry.bpm}
                      </span>
                      <span className="text-[10px] text-emerald-400/70">BPM</span>
                    </div>
                  </div>

                  {/* Featured CH-02 Blood Pressure Estimation: SBP / DBP */}
                  <div className="rounded-xl border border-sky-400/45 bg-gradient-to-b from-sky-950/55 to-[#050c16] px-2.5 py-2 shadow-[inset_0_0_16px_rgba(56,189,248,0.1)]">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-sky-300">
                        {t.hero.metricBp}
                      </span>
                      <span className="font-mono text-[9px] text-sky-400/80">mmHg</span>
                    </div>
                    <div className="mt-1.5 grid grid-cols-2 gap-1.5 font-mono">
                      <div className="rounded-lg border border-sky-500/25 bg-[#06101d] px-1.5 py-1">
                        <div className="text-[8.5px] font-semibold tracking-wider text-sky-400/85">
                          {t.hero.metricSbp}
                        </div>
                        <div className="mt-0.5 text-lg font-bold leading-none tabular-nums text-sky-200">
                          {telemetry.sbp}
                        </div>
                      </div>
                      <div className="rounded-lg border border-indigo-400/25 bg-[#06101d] px-1.5 py-1">
                        <div className="text-[8.5px] font-semibold tracking-wider text-indigo-300/85">
                          {t.hero.metricDbp}
                        </div>
                        <div className="mt-0.5 text-lg font-bold leading-none tabular-nums text-indigo-200">
                          {telemetry.dbp}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Compact J-J Interval & SQI Dual Row */}
                  <div className="grid grid-cols-2 gap-1.5 font-mono">
                    <div className="rounded-xl border border-slate-700/80 bg-[#050c16] px-2 py-2">
                      <div className="truncate text-[8.5px] uppercase tracking-wider text-slate-400">
                        J-J INT
                      </div>
                      <div className="mt-0.5 flex items-baseline gap-0.5">
                        <span className="text-sm font-bold tabular-nums text-slate-100">
                          {telemetry.jjMs}
                        </span>
                        <span className="text-[8.5px] text-slate-400">ms</span>
                      </div>
                    </div>
                    <div className="rounded-xl border border-amber-500/25 bg-[#050c16] px-2 py-2">
                      <div className="truncate text-[8.5px] uppercase tracking-wider text-amber-400/85">
                        SQI
                      </div>
                      <div className="mt-0.5 flex items-baseline gap-0.5">
                        <span className="text-sm font-bold tabular-nums text-amber-300">
                          {telemetry.sqi}
                        </span>
                        <span className="text-[8.5px] text-amber-400/75">%</span>
                      </div>
                    </div>
                  </div>

                  {/* Verified Publications Counter */}
                  <a
                    href="#publications"
                    className="rounded-xl border border-slate-700/80 bg-[#050c16] px-2.5 py-2 transition-colors hover:border-emerald-500/40"
                  >
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-slate-400">
                      {t.hero.metricPubs}
                    </span>
                    <div className="mt-0.5 flex items-baseline justify-between font-mono">
                      <span className="text-lg font-bold leading-none text-slate-100">
                        {PUBLICATIONS.length}
                      </span>
                      <span className="text-[10px] font-semibold text-amber-300">★ 2</span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Monitor Bottom Instrument Control Bar */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setFrozen((v) => !v)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                      frozen
                        ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                        : 'border-slate-700/90 bg-slate-900/90 text-slate-200 hover:border-emerald-400/50 hover:text-emerald-300'
                    }`}
                  >
                    {frozen ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                    <span>{frozen ? t.hero.ctrlResume : t.hero.ctrlFreeze}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700/90 bg-slate-900/90 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t.hero.ctrlReplay}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowMarkers((v) => !v)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                      showMarkers
                        ? 'border-amber-400/50 bg-amber-500/15 text-amber-200'
                        : 'border-slate-700/90 bg-slate-900/90 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Crosshair className="h-3.5 w-3.5" />
                    <span>{showMarkers ? t.hero.ctrlMarkersOn : t.hero.ctrlMarkersOff}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDualChannel((v) => !v)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                      dualChannel
                        ? 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                        : 'border-slate-700/90 bg-slate-900/90 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>{dualChannel ? t.hero.ctrlDualCh : t.hero.ctrlSingleCh}</span>
                  </button>
                </div>

                <span className="font-mono text-[10.5px] text-slate-400">
                  {reducedMotion && replayTrigger === 0 ? t.hero.reducedMotionHint : t.hero.bcgCaption}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
