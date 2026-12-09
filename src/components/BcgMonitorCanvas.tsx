import { useEffect, useRef } from 'react';
import {
  BCG_SAMPLE_COUNT,
  BCG_SAMPLE_RATE,
  FIDUCIAL_LABELS,
  REAL_BCG_BEATS,
  evaluateRealTelemetry,
  type FiducialLabel,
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
  onTelemetry?: (snapshot: TelemetrySnapshot) => void;
  onJPeakPulse?: () => void;
  channelBcgLabel: string;
  channelBpLabel: string;
}

interface BufferSample {
  bcg: number;
  bpwd: number;
  bpwdFwd: number;
  bpwdRef: number;
  sampleIndex: number;
  globalBeatKey: number;
  beatId: number;
  filled: boolean;
}

function circularSampleDist(a: number, b: number): number {
  const diff = Math.abs(a - b);
  return Math.min(diff, BCG_SAMPLE_COUNT - diff);
}

export function BcgMonitorCanvas({
  mode,
  dualChannel,
  showMarkers,
  frozen,
  replayTrigger,
  onTelemetry,
  onJPeakPulse,
  channelBcgLabel,
  channelBpLabel,
}: BcgMonitorCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const stateRef = useRef({
    simTime: 0,
    cursorCol: 0,
    hasWrapped: false,
    lastFrameMs: 0,
    lastJBeatKey: -1,
    beatCount: 0,
    lastTelemetryEmitMs: 0,
    samples: [] as BufferSample[],
    width: mode === 'desktop' ? 620 : 340,
    height: mode === 'desktop' ? 325 : 166,
  });

  const propsRef = useRef({
    dualChannel,
    showMarkers,
    frozen,
    onTelemetry,
    onJPeakPulse,
    channelBcgLabel,
    channelBpLabel,
  });

  propsRef.current = {
    dualChannel,
    showMarkers,
    frozen,
    onTelemetry,
    onJPeakPulse,
    channelBcgLabel,
    channelBpLabel,
  };

  // Sweep window in seconds across full canvas width (~3.3s desktop -> ~4 beats, ~2.2s mobile -> ~2.6 beats)
  const windowSec = mode === 'desktop' ? 3.3 : 2.2;

  // Reset / replay sweep buffer when replayTrigger or mode changes
  useEffect(() => {
    const st = stateRef.current;
    const cols = Math.max(240, Math.floor(st.width));
    st.samples = Array.from({ length: cols }, () => ({
      bcg: 0,
      bpwd: 0,
      bpwdFwd: 0,
      bpwdRef: 0,
      sampleIndex: 0,
      globalBeatKey: 0,
      beatId: 1,
      filled: false,
    }));
    // Start slightly into Beat 1 (~0.25s) so the very first beat sweeps onto screen immediately!
    st.simTime = 0.25;
    st.cursorCol = 0;
    st.hasWrapped = false;
    st.lastFrameMs = 0;
    st.lastJBeatKey = -1;
  }, [replayTrigger, mode]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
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
        st.samples = Array.from({ length: w }, (_, i) => {
          if (oldCols > 0) {
            const mappedIdx = Math.min(oldCols - 1, Math.floor((i / w) * oldCols));
            return { ...st.samples[mappedIdx] };
          }
          return {
            bcg: 0,
            bpwd: 0,
            bpwdFwd: 0,
            bpwdRef: 0,
            sampleIndex: 0,
            globalBeatKey: 0,
            beatId: 1,
            filled: false,
          };
        });
        st.cursorCol = Math.min(w - 1, Math.floor((st.cursorCol / Math.max(1, oldCols)) * w));
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;

    const drawGrid = (w: number, h: number, splitDual: boolean) => {
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, '#050c16');
      bgGrad.addColorStop(1, '#07111e');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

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

      if (splitDual) {
        const divY = Math.round(h * 0.6) + 0.5;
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
      ctx.font = `600 ${mode === 'desktop' ? 10.5 : 9.5}px "Sarasa Mono SC", "Sarasa UI SC", monospace`;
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

      // Always auto-play and continuously loop unless explicitly frozen by user
      if (!p.frozen && cols > 0) {
        if (st.lastFrameMs === 0) {
          st.lastFrameMs = nowMs;
        }
        const dtSec = Math.min(0.05, Math.max(0.004, (nowMs - st.lastFrameMs) / 1000));
        st.lastFrameMs = nowMs;

        const colsPerSec = cols / windowSec;
        const steps = Math.max(1, Math.round(dtSec * colsPerSec));
        const dtPerStep = dtSec / steps;

        for (let s = 0; s < steps; s++) {
          st.simTime += dtPerStep;
          const nextCol = (st.cursorCol + 1) % cols;
          if (nextCol < st.cursorCol) {
            st.hasWrapped = true;
          }
          st.cursorCol = nextCol;

          const sample = evaluateRealTelemetry(st.simTime);
          st.samples[nextCol] = {
            bcg: sample.bcg,
            bpwd: sample.bpwd,
            bpwdFwd: sample.bpwdFwd,
            bpwdRef: sample.bpwdRef,
            sampleIndex: sample.sampleIndex,
            globalBeatKey: sample.globalBeatKey,
            beatId: sample.beatId,
            filled: true,
          };

          // Detect passage through real J-wave sample index for synchronized pulse LED
          const beatMeta = REAL_BCG_BEATS[sample.beatId - 1];
          if (
            beatMeta &&
            circularSampleDist(sample.sampleIndex, beatMeta.J) <= 3 &&
            st.lastJBeatKey !== sample.globalBeatKey
          ) {
            st.lastJBeatKey = sample.globalBeatKey;
            st.beatCount += 1;
            p.onJPeakPulse?.();
          }

          if (nowMs - st.lastTelemetryEmitMs > 300) {
            st.lastTelemetryEmitMs = nowMs;
            const sqi = Number((98.2 + 0.5 * Math.sin(st.simTime * 0.65)).toFixed(1));
            const sbp = Math.round(118.5 + 1.5 * Math.sin(st.simTime * 0.45));
            const dbp = Math.round(76.0 + 1.0 * Math.cos(st.simTime * 0.39));
            p.onTelemetry?.({
              bpm: sample.bpm,
              jjMs: sample.jjMs,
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

      const divY = Math.round(h * 0.6);
      const bcgCenterY = splitDual ? h * 0.345 : h * 0.55;
      const bcgScaleY = splitDual ? h * 0.175 : h * 0.285;
      // BPWD lane: bottom = h - 22 (DBP), top = divY + 34 (SBP)
      const bpBottomY = h - 22;
      const bpHeight = Math.max(48, bpBottomY - (divY + 34));

      // BCG baseline
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(0, 245, 184, 0.12)';
      ctx.lineWidth = 1;
      ctx.moveTo(0, Math.round(bcgCenterY) + 0.5);
      ctx.lineTo(w, Math.round(bcgCenterY) + 0.5);
      ctx.stroke();

      const eraseGap = Math.max(14, Math.floor(cols * 0.042));

      const isHiddenByGap = (col: number): boolean => {
        if (!st.samples[col]?.filled) return true;
        if (!st.hasWrapped) {
          return col > st.cursorCol;
        }
        const distAhead = (col - st.cursorCol + cols) % cols;
        return distAhead > 0 && distAhead <= eraseGap;
      };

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

      // CH-01: Real 250 Hz denoised BCG trace
      strokeTrace(
        (s) => bcgCenterY - s.bcg * bcgScaleY,
        'rgba(0, 245, 184, 0.34)',
        mode === 'desktop' ? 4.8 : 4.0,
        'rgba(0, 245, 184, 0.65)',
        10
      );
      strokeTrace(
        (s) => bcgCenterY - s.bcg * bcgScaleY,
        '#00F5B8',
        mode === 'desktop' ? 2.1 : 1.95,
        'rgba(0, 245, 184, 0.9)',
        4
      );

      // CH-02: BPWD (Blood Pressure Waveform Decomposition — systolic peak strictly aligned to BCG K-wave)
      if (splitDual) {
        // Decomposed forward & reflected arterial waves (dashed)
        strokeTrace(
          (s) => bpBottomY - s.bpwdFwd * bpHeight,
          'rgba(56, 189, 248, 0.3)',
          1.1,
          undefined,
          0,
          [3, 3]
        );
        strokeTrace(
          (s) => bpBottomY - s.bpwdRef * bpHeight,
          'rgba(167, 139, 250, 0.36)',
          1.1,
          undefined,
          0,
          [2, 3]
        );
        // Composite BPWD arterial blood pressure curve
        strokeTrace(
          (s) => bpBottomY - s.bpwd * bpHeight,
          '#38BDF8',
          1.9,
          'rgba(56, 189, 248, 0.72)',
          6
        );
      }

      // Dynamic H-I-J-K-L ONLY fiducial markers (M and N strictly omitted) + K-to-BPWD alignment guide
      if (p.showMarkers && cols > 0) {
        const samplesPerCol = (windowSec * BCG_SAMPLE_RATE) / cols;
        const matchTol = Math.max(2.2, samplesPerCol * 1.15);

        // Locate exact visible columns for each beat's H, I, J, K, L
        type PtInfo = { x: number; y: number; bpY: number; dist: number };
        const beatMap = new Map<number, Map<FiducialLabel, PtInfo>>();

        for (let x = 20; x < cols - 20; x++) {
          if (isHiddenByGap(x)) continue;
          const s = st.samples[x];
          const beat = REAL_BCG_BEATS[s.beatId - 1];
          if (!beat) continue;

          for (const lbl of FIDUCIAL_LABELS) {
            const targetIdx = beat[lbl];
            const dist = circularSampleDist(s.sampleIndex, targetIdx);
            if (dist <= matchTol) {
              let perBeat = beatMap.get(s.globalBeatKey);
              if (!perBeat) {
                perBeat = new Map();
                beatMap.set(s.globalBeatKey, perBeat);
              }
              const prev = perBeat.get(lbl);
              if (!prev || dist < prev.dist) {
                perBeat.set(lbl, {
                  x,
                  y: bcgCenterY - s.bcg * bcgScaleY,
                  bpY: bpBottomY - s.bpwd * bpHeight,
                  dist,
                });
              }
            }
          }
        }

        // Annotate complete visible beats (all 5 H-I-J-K-L present)
        const completeBeats = Array.from(beatMap.entries())
          .filter(([, m]) => m.size === 5)
          .sort((a, b) => b[0] - a[0])
          .slice(0, mode === 'desktop' ? 2 : 1);

        let labeledSbp = false;

        for (const [, markersMap] of completeBeats) {
          // Subtle horizontal nudge if adjacent markers are very close (e.g., Beat 9 H/I or Beat 11 K/L)
          const pts = FIDUCIAL_LABELS.map((lbl) => ({
            lbl,
            pt: markersMap.get(lbl)!,
          }));

          for (let idx = 0; idx < pts.length; idx++) {
            const { lbl, pt } = pts[idx];
            const isJ = lbl === 'J';
            const isK = lbl === 'K';
            const isUp = lbl === 'H' || lbl === 'J' || lbl === 'L';

            let nudgeX = 0;
            if (lbl === 'H' && Math.abs(pts[1].pt.x - pt.x) < 10) nudgeX = -7;
            if (lbl === 'I' && Math.abs(pt.x - pts[0].pt.x) < 10) nudgeX = 5;
            if (lbl === 'L' && Math.abs(pt.x - pts[3].pt.x) < 10) nudgeX = 8;

            const offsetY = isUp ? (isJ ? -16 : -12) : 16;
            const minTopY = 34;
            const maxBotY = splitDual ? divY - 9 : h - 10;
            const labelY = Math.max(minTopY, Math.min(maxBotY, pt.y + offsetY));

            ctx.save();
            // Peak dot on actual real BCG sample
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, isJ ? 3.4 : isK ? 3.0 : 2.3, 0, Math.PI * 2);
            ctx.fillStyle = isJ ? '#F59E0B' : isK ? '#38BDF8' : '#7DD3FC';
            ctx.fill();

            // Vertical dashed K -> BPWD systolic peak alignment guide on desktop dual-channel
            if (isK && splitDual) {
              ctx.save();
              ctx.beginPath();
              ctx.strokeStyle = 'rgba(56, 189, 248, 0.36)';
              ctx.lineWidth = 1;
              ctx.setLineDash([2, 3]);
              ctx.moveTo(pt.x + 0.5, pt.y + 4);
              ctx.lineTo(pt.x + 0.5, pt.bpY - 4);
              ctx.stroke();
              ctx.setLineDash([]);

              // Peak dot on aligned BPWD systolic maximum
              ctx.beginPath();
              ctx.arc(pt.x, pt.bpY, 3.2, 0, Math.PI * 2);
              ctx.fillStyle = '#38BDF8';
              ctx.fill();

              if (!labeledSbp) {
                labeledSbp = true;
                const pillY = Math.max(divY + 21, pt.bpY - 14);
                ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
                ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.roundRect(pt.x - 16, pillY - 7, 32, 14, 4);
                ctx.fill();
                ctx.stroke();

                ctx.font = '700 8.5px "Sarasa Mono SC", monospace';
                ctx.fillStyle = '#E0F2FE';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('SBP', pt.x, pillY + 0.5);
              }
              ctx.restore();
            }

            if (isJ) {
              ctx.beginPath();
              ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
              ctx.lineWidth = 1;
              ctx.moveTo(pt.x, pt.y - 4);
              ctx.lineTo(pt.x, labelY + 5);
              ctx.stroke();

              ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
              ctx.strokeStyle = 'rgba(245, 158, 11, 0.85)';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.roundRect(pt.x - 10, labelY - 10, 20, 15, 4);
              ctx.fill();
              ctx.stroke();

              ctx.font = '700 10px "Sarasa Mono SC", monospace';
              ctx.fillStyle = '#FCD34D';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText('J', pt.x, labelY - 2.5);
            } else {
              ctx.font = '700 9.5px "Sarasa Mono SC", monospace';
              ctx.fillStyle = isK ? '#7DD3FC' : 'rgba(186, 230, 253, 0.92)';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(lbl, pt.x + nudgeX, labelY);
            }
            ctx.restore();
          }
        }

        // Subtle DBP callout at lowest diastolic trough of CH-02
        if (splitDual) {
          let bestDbpCol = -1;
          let minVal = 999;
          for (let x = Math.floor(cols * 0.25); x < cols - 28; x++) {
            if (isHiddenByGap(x)) continue;
            if (st.samples[x].bpwd < minVal) {
              minVal = st.samples[x].bpwd;
              bestDbpCol = x;
            }
          }
          if (bestDbpCol !== -1) {
            const dbpY = bpBottomY - st.samples[bestDbpCol].bpwd * bpHeight;
            ctx.save();
            ctx.beginPath();
            ctx.arc(bestDbpCol, dbpY, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = '#818CF8';
            ctx.fill();
            ctx.font = '700 8.5px "Sarasa Mono SC", monospace';
            ctx.fillStyle = 'rgba(199, 210, 254, 0.92)';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('DBP', bestDbpCol, Math.min(h - 9, dbpY + 11));
            ctx.restore();
          }
        }
      }

      // Glowing phosphor sweep cursor head
      if (cols > 0 && st.samples[st.cursorCol]?.filled) {
        const cur = st.samples[st.cursorCol];
        const cx = st.cursorCol;
        const cyBcg = bcgCenterY - cur.bcg * bcgScaleY;

        const beamGrad = ctx.createLinearGradient(cx - 16, 0, cx + 2, 0);
        beamGrad.addColorStop(0, 'rgba(0, 245, 184, 0)');
        beamGrad.addColorStop(1, 'rgba(0, 245, 184, 0.15)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(Math.max(0, cx - 16), 0, 18, h);

        ctx.save();
        ctx.shadowColor = '#00F5B8';
        ctx.shadowBlur = 14;
        ctx.fillStyle = '#E6FFF8';
        ctx.beginPath();
        ctx.arc(cx, cyBcg, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (splitDual) {
          const cyBp = bpBottomY - cur.bpwd * bpHeight;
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

      // Channel labels
      drawChannelLabel(p.channelBcgLabel, 12, 18, 'rgba(0, 245, 184, 0.94)');
      if (splitDual) {
        drawChannelLabel(p.channelBpLabel, 12, divY + 17, 'rgba(56, 189, 248, 0.94)');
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
      <span className="pointer-events-none absolute right-3 top-2.5 font-mono text-[10px] text-emerald-300/60">
        25 mm/s · 250 Hz
      </span>
    </div>
  );
}
