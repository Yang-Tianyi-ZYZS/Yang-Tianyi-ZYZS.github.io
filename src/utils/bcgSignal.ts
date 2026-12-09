/**
 * Real 250 Hz Denoised Ballistocardiogram (BCG) & K-Wave-Aligned BPWD Sampler.
 *
 * Uses the user's real denoised BCG recording (10 contiguous beats @ 250 Hz, cropped loop)
 * with H-I-J-K-L fiducial markers only (M and N intentionally omitted).
 * The CH-02 BPWD (Blood Pressure Waveform Decomposition) curve's systolic peak
 * aligns strictly (0.000 ms offset) with each beat's BCG K-wave.
 */

import {
  BCG_DURATION_SEC,
  BCG_SAMPLE_COUNT,
  BCG_SAMPLE_RATE,
  BPWD_COMPOSITE,
  BPWD_FORWARD,
  BPWD_REFLECTED,
  REAL_BCG_BEATS,
  REAL_BCG_SAMPLES,
  type RealBcgBeat,
} from '../data/realBcgData';

export type FiducialLabel = 'H' | 'I' | 'J' | 'K' | 'L';

export const FIDUCIAL_LABELS: FiducialLabel[] = ['H', 'I', 'J', 'K', 'L'];

function samplePeriodicArray(arr: number[], samplePos: number): number {
  const n = arr.length;
  const wrapped = ((samplePos % n) + n) % n;
  const i0 = Math.floor(wrapped);
  const i1 = (i0 + 1) % n;
  const frac = wrapped - i0;
  return arr[i0] * (1 - frac) + arr[i1] * frac;
}

export interface RealSignalSample {
  sampleIndex: number; // Continuous wrapped index in [0, 2500)
  loopCycle: number; // Integer loop counter (0, 1, 2...)
  bcg: number;
  bpwd: number; // Normalized [0, 1] -> 0 = DBP trough, 1 = SBP systolic peak (at K-wave)
  bpwdFwd: number;
  bpwdRef: number;
  beatId: number; // Active beat id (1..10)
  globalBeatKey: number; // Unique monotonically increasing beat key across loops
  bpm: number;
  jjMs: number;
}

/**
 * Find the active beat record for a wrapped 250 Hz sample index.
 */
function findBeatForSample(sampleIdx: number): RealBcgBeat {
  let active = REAL_BCG_BEATS[0];
  for (let i = 0; i < REAL_BCG_BEATS.length; i++) {
    if (sampleIdx >= REAL_BCG_BEATS[i].H - 35) {
      active = REAL_BCG_BEATS[i];
    } else {
      break;
    }
  }
  return active;
}

/**
 * Evaluate real BCG + K-aligned BPWD at continuous playback time `tSec`.
 */
export function evaluateRealTelemetry(tSec: number): RealSignalSample {
  const totalSamples = tSec * BCG_SAMPLE_RATE;
  const loopCycle = Math.floor(totalSamples / BCG_SAMPLE_COUNT);
  const sampleIndex = ((totalSamples % BCG_SAMPLE_COUNT) + BCG_SAMPLE_COUNT) % BCG_SAMPLE_COUNT;

  const beat = findBeatForSample(sampleIndex);
  const globalBeatKey = loopCycle * REAL_BCG_BEATS.length + beat.id;

  return {
    sampleIndex,
    loopCycle,
    bcg: samplePeriodicArray(REAL_BCG_SAMPLES, sampleIndex),
    bpwd: samplePeriodicArray(BPWD_COMPOSITE, sampleIndex),
    bpwdFwd: samplePeriodicArray(BPWD_FORWARD, sampleIndex),
    bpwdRef: samplePeriodicArray(BPWD_REFLECTED, sampleIndex),
    beatId: beat.id,
    globalBeatKey,
    bpm: beat.bpm,
    jjMs: beat.jjMs,
  };
}

export { BCG_DURATION_SEC, BCG_SAMPLE_COUNT, BCG_SAMPLE_RATE, REAL_BCG_BEATS };
