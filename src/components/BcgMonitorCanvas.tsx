import { useEffect, useRef } from 'react';
import {
  BCG_MARKERS,
  evaluateCardiacPhase,
  sampleBcg,
  sampleBpDecomposition,
} from '../utils/bcgSignal';

export interface TelemetrySnapshot {
  bpm: number;
  jjMs: number;
  sbp: number;
  dbp: number;
  sqi: number;
  beatCount: number;
}

interface BcgMonitorCanvasProps {
  mode: 'desktop' | 'mobile';
  dualChannel: boolean;
  showMarkers: boolean;
  frozen: boolean;
  replayTrigger: number;
  reducedMotion: boolean;
  onTelemetry?: (snapshot: TelemetrySnapshot) => void;
  onJPeakPulse?: () => void;
  channelBcgLabel: string;
  channelBpLabel: string;
}

interface BufferSample {
  bcg: number;
  bp: number;
  bpFwd: number;
  bpRef: number;
  phase: number;
  beatIndex: number;
  filled: boolean;
}

export function BcgMonitorCanvas({
  mode,
  dualChannel,
  showMarkers,
  frozen,
  replayTrigger,
  reducedMotion,
  onTelemetry,
  onJPeakPulse,
  channelBcgLabel,
  channelBpLabel,
}: BcgMonitorCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Mutable animation state kept outside React renders for locked 60fps performance
  const stateRef = useRef({
    simTime: 0,
    cursorCol: 0,
    hasWrapped: false,
    lastFrameMs: 0,
    lastBeatIndex: -1,
    lastJPhaseCrossed: -1,
    beatCount: 0,
    lastTelemetryEmitMs: 0,
    samples: [] as BufferSample[],
    width: 600,
    height: mode === 'desktop' ? 320 : 185,
  });

  const propsRef = useRef({
    dualChannel,
    showMarkers,
    frozen,
    reducedMotion,
    onTelemetry,
    onJPeakPulse,
    channelBcgLabel,
    channelBpLabel,
  });

  propsRef.current = {
    dualChannel,
    showMarkers,
    frozen,
    reducedMotion,
    onTelemetry,
    onJPeakPulse,
    channelBcgLabel,
    channelBpLabel,
  };

  // Sweep window in physiological seconds across full canvas width
  const windowSec = mode === 'desktop' ? 3.5 : 2.25;

  // Reset / replay sweep buffer when replayTrigger or mode changes
  useEffect(() => {
    const st = stateRef.current;
    const cols = Math.max(240, Math.floor(st.width));
    st.samples = Array.from({ length: cols }, () => ({
      bcg: 0,
      bp: 0,
      bpFwd: 0,
      bpRef: 0,
      phase: 0,
      beatIndex: 0,
      filled: false,
    }));
    st.simTime = 0;
    st.cursorCol = 0;
    st.hasWrapped = false;
    st.lastFrameMs = 0;
    st.lastJPhaseCrossed = -1;

    // If reduced motion is preferred and user didn't explicitly click replay (replayTrigger === 0),
    // pre-fill full crisp static physiological trace immediately.
    if (propsRef.current.reducedMotion && replayTrigger === 0) {
      for (let i = 0; i < cols; i++) {
        const t = (i / cols) * windowSec;
        const { phase, beatIndex } = evaluateCardiacPhase(t);
        const bp = sampleBpDecomposition(t);
        st.samples[i] = {
          bcg: sampleBcg(t),
          bp: bp.composite,
          bpFwd: bp.forward,
          bpRef: bp.reflected,
          phase,
          beatIndex,
          filled: true,
        };
      }
      st.cursorCol = cols - 1;
      st.hasWrapped = false;
    }
  }, [replayTrigger, mode, windowSec]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(240, Math.floor(rect.width));
      const h = Math.max(150, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const st = stateRef.current;
      const oldCols = st.samples.length;
      st.width = w;
      st.height = h;

      if (oldCols !== w) {
        const newSamples: BufferSample[] = Array.from({ length: w }, (_, i) => {
          if (propsRef.current.reducedMotion && replayTrigger === 0) {
            const t = (i / w) * windowSec;
            const { phase, beatIndex } = evaluateCardiacPhase(t);
            const bp = sampleBpDecomposition(t);
            return {
              bcg: sampleBcg(t),
              bp: bp.composite,
              bpFwd: bp.forward,
              bpRef: bp.reflected,
              phase,
              beatIndex,
              filled: true,
            };
          }
          if (oldCols > 0) {
            const mappedIdx = Math.min(oldCols - 1, Math.floor((i / w) * oldCols));
            return { ...st.samples[mappedIdx] };
          }
          return {
            bcg: 0,
            bp: 0,
            bpFwd: 0,
            bpRef: 0,
            phase: 0,
            beatIndex: 0,
            filled: false,
          };
        });
        st.samples = newSamples;
        st.cursorCol = Math.min(w - 1, Math.floor((st.cursorCol / Math.max(1, oldCols)) * w));
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;

    const drawGrid = (w: number, h: number, splitDual: boolean) => {
      // Deep clinical monitor glass background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#050c16');
      bgGrad.addColorStop(1, '#07111e');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle 1mm minor & 5mm major clinical graph grid
      const minor = mode === 'desktop' ? 16 : 14;
      const major = minor * 5;

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(0, 245, 184, 0.045)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += minor) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
      }
      for (let y = 0; y <= h; y += minor) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
      }
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.09)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += major) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, h);
      }
      for (let y = 0; y <= h; y += major) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(w, y + 0.5);
      }
      ctx.stroke();

      // Channel divider for dual-channel desktop HUD
      if (splitDual) {
        const divY = Math.round(h * 0.62) + 0.5;
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
        ctx.setLineDash([4, 4]);
        ctx.moveTo(0, divY);
        ctx.lineTo(w, divY);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    };

    const drawChannelLabel = (text: string, x: number, y: number, color: string) => {
      ctx.save();
      ctx.font = `600 ${mode === 'desktop' ? 10.5 : 9.5}px "JetBrains Mono", monospace`;
      ctx.fillStyle = color;
      ctx.fillText(text, x, y);
      ctx.restore();
    };

    const renderFrame = (nowMs: number) => {
      const st = stateRef.current;
      const p = propsRef.current;
      const w = st.width;
      const h = st.height;
      const cols = st.samples.length;

      const isStaticReduced = p.reducedMotion && replayTrigger === 0;

      if (!p.frozen && !isStaticReduced && cols > 0) {
        if (st.lastFrameMs === 0) {
          st.lastFrameMs = nowMs;
        }
        const dtSec = Math.min(0.05, Math.max(0, (nowMs - st.lastFrameMs) / 1000));
        st.lastFrameMs = nowMs;

        // Advance columns proportionally to sweep window speed
        const colsPerSec = cols / windowSec;
        const stepFloat = dtSec * colsPerSec;
        const steps = Math.max(1, Math.round(stepFloat));
        const dtPerStep = dtSec / steps;

        for (let s = 0; s < steps; s++) {
          st.simTime += dtPerStep;
          const nextCol = (st.cursorCol + 1) % cols;
          if (nextCol < st.cursorCol) {
            st.hasWrapped = true;
          }
          st.cursorCol = nextCol;

          const { phase, beatIndex, bpm, jjMs } = evaluateCardiacPhase(st.simTime);
          const bcgVal = sampleBcg(st.simTime);
          const bp = sampleBpDecomposition(st.simTime);

          st.samples[nextCol] = {
            bcg: bcgVal,
            bp: bp.composite,
            bpFwd: bp.forward,
            bpRef: bp.reflected,
            phase,
            beatIndex,
            filled: true,
          };

          // Detect J-wave peak crossing (phase ~ 0.348) to trigger synchronized pulse LED
          if (phase >= 0.348 && st.lastJPhaseCrossed !== beatIndex) {
            st.lastJPhaseCrossed = beatIndex;
            st.beatCount += 1;
            p.onJPeakPulse?.();
          }

          // Emit live telemetry numbers ~3x/sec
          if (nowMs - st.lastTelemetryEmitMs > 320) {
            st.lastTelemetryEmitMs = nowMs;
            const sqi = Number((98.1 + 0.6 * Math.sin(st.simTime * 0.7)).toFixed(1));
            // Physiologically synchronized beat-to-beat BP estimation (mmHg)
            const sbp = Math.round(118.4 + 1.6 * Math.sin(st.simTime * 0.42));
            const dbp = Math.round(76.1 + 1.1 * Math.cos(st.simTime * 0.37));
            p.onTelemetry?.({
              bpm,
              jjMs,
              sbp,
              dbp,
              sqi,
              beatCount: st.beatCount,
            });
          }
        }
      } else {
        st.lastFrameMs = nowMs;
      }

      const splitDual = mode === 'desktop' && p.dualChannel;
      drawGrid(w, h, splitDual);

      const bcgCenterY = splitDual ? h * 0.37 : h * 0.56;
      const bcgScaleY = splitDual ? h * 0.175 : h * 0.255;
      const bpCenterY = h * 0.83;
      const bpScaleY = h * 0.125;

      // Baseline reference lines
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(0, 245, 184, 0.12)';
      ctx.lineWidth = 1;
      ctx.moveTo(0, Math.round(bcgCenterY) + 0.5);
      ctx.lineTo(w, Math.round(bcgCenterY) + 0.5);
      ctx.stroke();

      // Erase gap ahead of live sweep cursor (classic ICU bedside monitor look)
      const eraseGap = isStaticReduced ? 0 : Math.max(14, Math.floor(cols * 0.042));

      const isHiddenByGap = (col: number): boolean => {
        if (!st.samples[col]?.filled) return true;
        if (isStaticReduced || !st.hasWrapped) {
          return col > st.cursorCol;
        }
        const distAhead = (col - st.cursorCol + cols) % cols;
        return distAhead > 0 && distAhead <= eraseGap;
      };

      // Helper to stroke continuous trace segments cleanly across wrap boundary
      const strokeTrace = (
        getY: (sample: BufferSample) => number,
        strokeStyle: string,
        lineWidth: number,
        glowColor?: string,
        glowBlur = 0,
        dash: number[] = []
      ) => {
        ctx.save();
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        if (dash.length) ctx.setLineDash(dash);
        if (glowColor && glowBlur > 0) {
          ctx.shadowColor = glowColor;
          ctx.shadowBlur = glowBlur;
        }

        let drawing = false;
        ctx.beginPath();
        for (let x = 0; x < cols; x++) {
          if (isHiddenByGap(x)) {
            if (drawing) {
              ctx.stroke();
              ctx.beginPath();
              drawing = false;
            }
            continue;
          }
          const y = getY(st.samples[x]);
          if (!drawing) {
            ctx.moveTo(x, y);
            drawing = true;
          } else {
            ctx.lineTo(x, y);
          }
        }
        if (drawing) ctx.stroke();
        ctx.restore();
      };

      // Channel 1: BCG trace (outer phosphor glow + crisp bright core)
      strokeTrace(
        (s) => bcgCenterY - s.bcg * bcgScaleY,
        'rgba(0, 245, 184, 0.34)',
        mode === 'desktop' ? 5 : 4.2,
        'rgba(0, 245, 184, 0.65)',
        10
      );
      strokeTrace(
        (s) => bcgCenterY - s.bcg * bcgScaleY,
        '#00F5B8',
        mode === 'desktop' ? 2.15 : 2.0,
        'rgba(0, 245, 184, 0.9)',
        4
      );

      // Channel 2 (Desktop dual-channel): Blood Pressure / Hemodynamic Decomposition
      if (splitDual) {
        // Decomposed forward & reflected sub-components (dashed subtle overlays)
        strokeTrace(
          (s) => bpCenterY - s.bpFwd * bpScaleY,
          'rgba(56, 189, 248, 0.34)',
          1.15,
          undefined,
          0,
          [3, 3]
        );
        strokeTrace(
          (s) => bpCenterY - s.bpRef * bpScaleY,
          'rgba(167, 139, 250, 0.38)',
          1.15,
          undefined,
          0,
          [2, 3]
        );
        // Composite arterial blood pressure waveform
        strokeTrace(
          (s) => bpCenterY - s.bp * bpScaleY,
          '#38BDF8',
          1.85,
          'rgba(56, 189, 248, 0.7)',
          6
        );
      }

      // Dynamic H-I-J-K-L physiological peak annotations
      if (p.showMarkers && cols > 0) {
        // Group visible columns by beatIndex and annotate the clearest complete visible beat(s)
        const beatMarkers = new Map<
          number,
          Map<string, { x: number; y: number; dist: number; polarity: 1 | -1 }>
        >();

        for (let x = 22; x < cols - 22; x++) {
          if (isHiddenByGap(x)) continue;
          const s = st.samples[x];
          for (const mk of BCG_MARKERS) {
            const dist = Math.abs(s.phase - mk.phase);
            if (dist < 0.022) {
              let perBeat = beatMarkers.get(s.beatIndex);
              if (!perBeat) {
                perBeat = new Map();
                beatMarkers.set(s.beatIndex, perBeat);
              }
              const prev = perBeat.get(mk.label);
              if (!prev || dist < prev.dist) {
                perBeat.set(mk.label, {
                  x,
                  y: bcgCenterY - s.bcg * bcgScaleY,
                  dist,
                  polarity: mk.polarity,
                });
              }
            }
          }
        }

        // Annotate complete beats (all 5 H-I-J-K-L visible); on mobile annotate up to 1 beat for clean clarity
        const completeBeats = Array.from(beatMarkers.entries())
          .filter(([, m]) => m.size === 5)
          .sort((a, b) => b[0] - a[0])
          .slice(0, mode === 'desktop' ? 2 : 1);

        for (const [, markersMap] of completeBeats) {
          for (const [label, pt] of markersMap.entries()) {
            const isJ = label === 'J';
            const offsetY = pt.polarity === 1 ? (isJ ? -16 : -13) : 18;
            const minTopY = 34;
            const labelY = Math.max(minTopY, Math.min(splitDual ? h * 0.59 : h - 10, pt.y + offsetY));

            ctx.save();
            // Connector dot on actual peak
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, isJ ? 3.4 : 2.3, 0, Math.PI * 2);
            ctx.fillStyle = isJ ? '#F59E0B' : '#38BDF8';
            ctx.fill();

            if (isJ) {
              // Subtle vertical cue + highlight badge for dominant J-wave
              ctx.beginPath();
              ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
              ctx.lineWidth = 1;
              ctx.moveTo(pt.x, pt.y - 4);
              ctx.lineTo(pt.x, labelY + 5);
              ctx.stroke();

              ctx.fillStyle = 'rgba(245, 158, 11, 0.18)';
              ctx.strokeStyle = 'rgba(245, 158, 11, 0.85)';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.roundRect(pt.x - 10, labelY - 10, 20, 15, 4);
              ctx.fill();
              ctx.stroke();

              ctx.font = '700 10px "JetBrains Mono", monospace';
              ctx.fillStyle = '#FCD34D';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText('J', pt.x, labelY - 2.5);
            } else {
              ctx.font = '600 9.5px "JetBrains Mono", monospace';
              ctx.fillStyle = 'rgba(186, 230, 253, 0.92)';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(label, pt.x, labelY);
            }
            ctx.restore();
          }
        }

        // Subtle SBP (systolic peak) & DBP (end-diastolic trough) callout on CH-02 BP decomposition
        if (splitDual) {
          let bestSbp: { x: number; y: number; dist: number; beat: number } | null = null;
          let bestDbp: { x: number; y: number; dist: number; beat: number } | null = null;

          for (let x = Math.floor(cols * 0.34); x < cols - 30; x++) {
            if (isHiddenByGap(x)) continue;
            const s = st.samples[x];
            const dSbp = Math.abs(s.phase - 0.44);
            if (dSbp < 0.025) {
              if (!bestSbp || s.beatIndex > bestSbp.beat || (s.beatIndex === bestSbp.beat && dSbp < bestSbp.dist)) {
                bestSbp = { x, y: bpCenterY - s.bp * bpScaleY, dist: dSbp, beat: s.beatIndex };
              }
            }
            const dDbp = Math.abs(s.phase - 0.08);
            if (dDbp < 0.025) {
              if (!bestDbp || s.beatIndex > bestDbp.beat || (s.beatIndex === bestDbp.beat && dDbp < bestDbp.dist)) {
                bestDbp = { x, y: bpCenterY - s.bp * bpScaleY, dist: dDbp, beat: s.beatIndex };
              }
            }
          }

          if (bestSbp) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(bestSbp.x, bestSbp.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#38BDF8';
            ctx.fill();
            const pillY = Math.max(Math.round(h * 0.62) + 22, bestSbp.y - 14);
            ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(bestSbp.x - 15, pillY - 7, 30, 14, 4);
            ctx.fill();
            ctx.stroke();
            ctx.font = '700 8.5px "JetBrains Mono", monospace';
            ctx.fillStyle = '#BAE6FD';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('SBP', bestSbp.x, pillY + 0.5);
            ctx.restore();
          }

          if (bestDbp) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(bestDbp.x, bestDbp.y, 2.6, 0, Math.PI * 2);
            ctx.fillStyle = '#818CF8';
            ctx.fill();
            const dbpY = Math.min(h - 9, bestDbp.y + 12);
            ctx.font = '700 8.5px "JetBrains Mono", monospace';
            ctx.fillStyle = 'rgba(199, 210, 254, 0.92)';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('DBP', bestDbp.x, dbpY);
            ctx.restore();
          }
        }
      }

      // Glowing oscilloscope sweep cursor head
      if (!isStaticReduced && cols > 0 && st.samples[st.cursorCol]?.filled) {
        const cur = st.samples[st.cursorCol];
        const cx = st.cursorCol;
        const cyBcg = bcgCenterY - cur.bcg * bcgScaleY;

        // Faint vertical sweep beam
        const beamGrad = ctx.createLinearGradient(cx - 14, 0, cx + 2, 0);
        beamGrad.addColorStop(0, 'rgba(0, 245, 184, 0)');
        beamGrad.addColorStop(1, 'rgba(0, 245, 184, 0.14)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(Math.max(0, cx - 14), 0, 16, h);

        // Bright phosphor dot on BCG cursor
        ctx.save();
        ctx.shadowColor = '#00F5B8';
        ctx.shadowBlur = 14;
        ctx.fillStyle = '#E6FFF8';
        ctx.beginPath();
        ctx.arc(cx, cyBcg, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (splitDual) {
          const cyBp = bpCenterY - cur.bp * bpScaleY;
          ctx.save();
          ctx.shadowColor = '#38BDF8';
          ctx.shadowBlur = 12;
          ctx.fillStyle = '#E0F2FE';
          ctx.beginPath();
          ctx.arc(cx, cyBp, 3.0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Channel labels inside monitor glass
      drawChannelLabel(p.channelBcgLabel, 12, 18, 'rgba(0, 245, 184, 0.92)');
      if (splitDual) {
        drawChannelLabel(p.channelBpLabel, 12, Math.round(h * 0.62) + 17, 'rgba(56, 189, 248, 0.92)');
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [mode, replayTrigger, windowSec]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-xl border border-emerald-500/25 bg-[#050c16] shadow-[inset_0_0_28px_rgba(0,245,184,0.06)] ${
        mode === 'desktop' ? 'h-[325px]' : 'h-[166px]'
      }`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" aria-label="Live Ballistocardiogram Monitor" />
      {/* Subtle CRT / monitor corner calibration ticks */}
      <span className="pointer-events-none absolute right-3 top-2.5 font-mono text-[10px] text-emerald-300/60">
        25 mm/s · 1.0 mV
      </span>
    </div>
  );
}
