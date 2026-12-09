/**
 * Regenerate src/data/realBcgData.ts from store CSVs.
 * Keeps the longest contiguous H–I–J–K–L run (beats 1–10); drops beat 11 and tail
 * so looped playback has no ~1680 ms wrap gap / BPWD flat line.
 */
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(__dirname, '..');

const STORE = process.env.BCG_STORE_ROOT
  ?? '/cursor/stores/bc-e020e52e-fa90-4586-8cd6-bb76fa8e8399/uploads';
const BCG_CSV = join(STORE, 'YTY_BCG1_denoised_250Hz.csv');
const MARKERS_CSV = join(STORE, 'YTY_BCG1_HIJKLMN.csv');
const OUT_TS = join(repoRoot, 'src/data/realBcgData.ts');
/** Full 10 s / 2500-sample BPWD source (absolute beat indices). Not the cropped `realBcgData.ts`. */
const LEGACY_BPWD_GIT = '3cf6f2d:src/data/realBcgData.ts';

const RATE = 250;
const PRE = 35;
const BEAT_COUNT = 10; // beats 1..10 (exclude beat 11 + file tail)

function parseCsvLine(line) {
  return line.split(',').map((s) => s.trim());
}

function loadBcg() {
  const lines = readFileSync(BCG_CSV, 'utf8').trim().split(/\r?\n/);
  const header = parseCsvLine(lines[0]);
  const named = header.findIndex((h) => /bcg/i.test(h));
  const col = named >= 0 ? named : header.length - 1;
  const raw = lines.slice(1).map((ln) => Number.parseFloat(parseCsvLine(ln)[col]));
  const peak = Math.max(...raw);
  if (!Number.isFinite(peak) || peak <= 0) throw new Error('BCG peak scale is invalid');
  // Match the original site scale: divide by the positive peak so the largest J is 1.0.
  return raw.map((v) => v / peak);
}

function loadBeats() {
  const lines = readFileSync(MARKERS_CSV, 'utf8').trim().split(/\r?\n/);
  const header = parseCsvLine(lines[0]);
  const idx = (name) => header.indexOf(name);
  const beats = [];
  for (const line of lines.slice(1)) {
    if (!line.trim()) continue;
    const row = parseCsvLine(line);
    beats.push({
      id: Number(row[idx('beat_id')]),
      H: Number(row[idx('H_index_250')]),
      I: Number(row[idx('I_index_250')]),
      J: Number(row[idx('J_index_250')]),
      K: Number(row[idx('K_index_250')]),
      L: Number(row[idx('L_index_250')]),
    });
  }
  return beats;
}

function loadLegacyBpwdFull() {
  const text = execSync(`git show ${LEGACY_BPWD_GIT}`, {
    cwd: repoRoot,
    encoding: 'utf8',
  });
  const pull = (name) => {
    const re = new RegExp(`export const ${name}: number\\[\\] = (\\[[\\s\\S]*?\\]);`);
    const m = text.match(re);
    if (!m) throw new Error(`Missing ${name} in ${LEGACY_BPWD_GIT}`);
    const arr = JSON.parse(m[1]);
    if (arr.length < 2500) {
      throw new Error(`${name} in ${LEGACY_BPWD_GIT} expected >=2500 samples, got ${arr.length}`);
    }
    return arr;
  };
  return {
    composite: pull('BPWD_COMPOSITE'),
    forward: pull('BPWD_FORWARD'),
    reflected: pull('BPWD_REFLECTED'),
  };
}

function alignBeatAtK(segment, kRel) {
  const peak = segment[kRel];
  if (!Number.isFinite(peak) || peak <= 0) return segment;
  const scale = 1 / peak;
  return segment.map((v) => Math.min(1, v * scale));
}

/** Stitch using absolute 250 Hz indices into `lanes` (full-length recording arrays). */
function stitchBeatLanesAbsolute(beats, lanes, lastH) {
  const templates = [];
  for (let i = 0; i < BEAT_COUNT - 1; i++) {
    templates.push(lanes.slice(beats[i].H, beats[i + 1].H));
  }
  templates.push(lanes.slice(beats[BEAT_COUNT - 1].H, lastH));

  const aligned = templates.map((tpl, i) => {
    const kRel = beats[i].K - beats[i].H;
    return alignBeatAtK(tpl, kRel);
  });

  const pre = lanes.slice(beats[0].H - PRE, beats[0].H);
  return [...pre, ...aligned.flat()];
}

function formatBeatList(beats, offset) {
  const picked = beats.slice(0, BEAT_COUNT);
  return picked.map((b, i) => {
    const prev = picked[i - 1];
    const jjMs =
      i === 0
        ? Math.round(((picked[1].H - b.H) / RATE) * 1000)
        : Math.round(((b.H - prev.H) / RATE) * 1000);
    const bpm = Math.round(60000 / jjMs);
    const rel = (x) => x - offset;
    return {
      id: b.id,
      H: rel(b.H),
      I: rel(b.I),
      J: rel(b.J),
      K: rel(b.K),
      L: rel(b.L),
      jjMs,
      bpm,
    };
  });
}

function main() {
  const allBeats = loadBeats();
  if (allBeats.length < 11) throw new Error('Expected at least 11 annotated beats');

  const beats = allBeats.slice(0, BEAT_COUNT);
  const offset = beats[0].H - PRE;
  const endH = allBeats[BEAT_COUNT].H; // beat 11 H — end of 10-beat cycle

  const bcgFull = loadBcg();
  const bcg = bcgFull.slice(offset, endH);

  const legacy = loadLegacyBpwdFull();
  const composite = stitchBeatLanesAbsolute(allBeats, legacy.composite, endH);
  const forward = stitchBeatLanesAbsolute(allBeats, legacy.forward, endH);
  const reflected = stitchBeatLanesAbsolute(allBeats, legacy.reflected, endH);

  const count = bcg.length;
  if (composite.length !== count || forward.length !== count || reflected.length !== count) {
    throw new Error(
      `Length mismatch: BCG ${count}, composite ${composite.length}, fwd ${forward.length}, ref ${reflected.length}`,
    );
  }
  const duration = count / RATE;
  const beatRows = formatBeatList(allBeats, offset);

  const header = `// Auto-generated from user-provided real 250 Hz denoised BCG (YTY_BCG1_denoised_250Hz.csv)
// and H-I-J-K-L fiducials (YTY_BCG1_HIJKLMN.csv). Cropped to ${BEAT_COUNT} contiguous beats (1–${BEAT_COUNT})
// ending before beat 11 / file tail to remove the ~1680 ms loop gap and BPWD diastolic flat line.
// BPWD stitched from full-length baseline (commit 3cf6f2d) using absolute fiducial indices.
// BPWD peaks scaled so each beat's systolic maximum is exactly at the BCG K-wave sample (1.0).
// Regenerate: node scripts/generate-real-bcg-data.mjs
`;

  const fmtArr = (arr) => JSON.stringify(arr.map((v) => Number(v.toFixed(4))));

  const body = `${header}
export interface RealBcgBeat {
  id: number;
  H: number;
  I: number;
  J: number;
  K: number;
  L: number;
  jjMs: number;
  bpm: number;
}

export const BCG_SAMPLE_RATE = ${RATE};
export const BCG_SAMPLE_COUNT = ${count};
export const BCG_DURATION_SEC = ${duration.toFixed(2)};

export const REAL_BCG_BEATS: RealBcgBeat[] = ${JSON.stringify(beatRows, null, 2)};

export const REAL_BCG_SAMPLES: number[] = ${fmtArr(bcg)};

export const BPWD_COMPOSITE: number[] = ${fmtArr(composite)};

export const BPWD_FORWARD: number[] = ${fmtArr(forward)};

export const BPWD_REFLECTED: number[] = ${fmtArr(reflected)};
`;

  writeFileSync(OUT_TS, body);
  console.log(`Wrote ${OUT_TS}`);
  console.log(`Beats: ${BEAT_COUNT}, samples: ${count}, duration: ${duration.toFixed(3)} s`);
  for (const b of beatRows) {
    const v = composite[b.K];
    console.log(`  beat ${b.id}: K@${b.K} composite=${v.toFixed(4)}`);
  }
}

main();