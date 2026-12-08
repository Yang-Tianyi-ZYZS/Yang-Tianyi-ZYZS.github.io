/**
 * Physiological Ballistocardiogram (BCG) & Blood Pressure Decomposition Synthesizer.
 *
 * Models the canonical longitudinal head-foot BCG waveform complex (G-H-I-J-K-L-M-N)
 * using calibrated Gaussian wavelets with subtle respiratory baseline modulation
 * and realistic beat-to-beat heart rate variability (HRV).
 */

export interface BcgWaveMarker {
  label: 'H' | 'I' | 'J' | 'K' | 'L';
  phase: number; // Normalized position within a single cardiac cycle [0, 1)
  polarity: 1 | -1;
}

interface Wavelet {
  mu: number;
  amp: number;
  sigma: number;
}

// Calibrated G-H-I-J-K-L-M-N complex morphology (normalized cardiac phase 0..1)
const BCG_WAVELETS: Wavelet[] = [
  { mu: 0.145, amp: -0.09, sigma: 0.017 }, // G: pre-systolic small dip
  { mu: 0.21, amp: 0.34, sigma: 0.021 }, // H: headward systolic onset
  { mu: 0.275, amp: -0.52, sigma: 0.02 }, // I: footward recoil valley
  { mu: 0.348, amp: 1.08, sigma: 0.023 }, // J: dominant headward systolic peak
  { mu: 0.425, amp: -0.78, sigma: 0.024 }, // K: deep footward deceleration trough
  { mu: 0.505, amp: 0.42, sigma: 0.026 }, // L: diastolic secondary upward wave
  { mu: 0.59, amp: -0.19, sigma: 0.028 }, // M: smaller diastolic dip
  { mu: 0.675, amp: 0.14, sigma: 0.032 }, // N: late diastolic rebound
];

export const BCG_MARKERS: BcgWaveMarker[] = [
  { label: 'H', phase: 0.21, polarity: 1 },
  { label: 'I', phase: 0.275, polarity: -1 },
  { label: 'J', phase: 0.348, polarity: 1 },
  { label: 'K', phase: 0.425, polarity: -1 },
  { label: 'L', phase: 0.505, polarity: 1 },
];

function gaussian(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z);
}

/**
 * Evaluate continuous cardiac phase and beat index at wall-clock time `tSec`.
 * Incorporates subtle sinusoidal HRV (~66-70 BPM, ~0.88s J-J interval).
 */
export function evaluateCardiacPhase(tSec: number): {
  phase: number;
  beatIndex: number;
  bpm: number;
  jjMs: number;
} {
  const baseHz = 1.135; // ~68.1 BPM
  // Smooth respiratory sinus arrhythmia modulation
  const hrvPhaseOffset = 0.028 * Math.sin(2 * Math.PI * 0.21 * tSec);
  const continuousBeats = tSec * baseHz + hrvPhaseOffset;
  const beatIndex = Math.floor(continuousBeats);
  const phase = ((continuousBeats % 1) + 1) % 1;

  // Instantaneous derivative -> instantaneous BPM & J-J interval
  const instHz = baseHz + 0.028 * 2 * Math.PI * 0.21 * Math.cos(2 * Math.PI * 0.21 * tSec);
  const bpm = Math.round(instHz * 60);
  const jjMs = Math.round(1000 / instHz);

  return { phase, beatIndex, bpm, jjMs };
}

/**
 * Synthesize normalized longitudinal BCG value in approx [-1, 1.15].
 */
export function sampleBcg(tSec: number): number {
  const { phase, beatIndex } = evaluateCardiacPhase(tSec);

  // Respiratory amplitude modulation (subtle realistic envelope)
  const respMod = 1 + 0.075 * Math.sin(2 * Math.PI * 0.22 * tSec);
  const respBaseline = 0.035 * Math.sin(2 * Math.PI * 0.22 * tSec - 0.6);

  // Tiny beat-to-beat physiological micro-variation
  const beatScale = 1 + 0.03 * Math.sin(beatIndex * 1.73);

  let val = 0;
  for (const w of BCG_WAVELETS) {
    // Wrap around phase boundaries cleanly
    let d = phase - w.mu;
    if (d > 0.5) d -= 1;
    if (d < -0.5) d += 1;
    val += w.amp * gaussian(d, 0, w.sigma);
  }

  // Faint instrumentation micro-ripple
  const microNoise = 0.008 * Math.sin(tSec * 53.1) + 0.006 * Math.cos(tSec * 89.7);
  return val * respMod * beatScale + respBaseline + microNoise;
}

/**
 * Synthesize synchronized Arterial Blood Pressure / Hemodynamic Decomposition trace
 * (forward systolic percussion wave + reflected dicrotic wave), phase-locked to BCG.
 */
export function sampleBpDecomposition(tSec: number): {
  composite: number;
  forward: number;
  reflected: number;
} {
  const { phase } = evaluateCardiacPhase(tSec);

  // Forward systolic wave peaks slightly after BCG J-wave (pulse transit time)
  let dFwd = phase - 0.44;
  if (dFwd > 0.5) dFwd -= 1;
  if (dFwd < -0.5) dFwd += 1;
  const forward = 0.92 * gaussian(dFwd, 0, 0.088);

  // Reflected arterial wave (dicrotic bump)
  let dRef = phase - 0.65;
  if (dRef > 0.5) dRef -= 1;
  if (dRef < -0.5) dRef += 1;
  const reflected = 0.42 * gaussian(dRef, 0, 0.115);

  // Diastolic exponential tail baseline
  const composite = forward + reflected - 0.36;
  return {
    composite,
    forward: forward - 0.36,
    reflected: reflected - 0.36,
  };
}
