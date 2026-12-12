import voice from "./data/voice.json";

// ───────────────────────────────────────────────────────────────────────────
//  Estimated timing from the voice envelope.
//  voice.json (scripts/analyze-audio.py) holds the REAL loudness of narration.wav for every video frame
//  (base-36 char per frame, 0..35) plus a map of every audible pause ≥ 4 frames.
//  • alignItems(): estimates each script item (sentence / "he said" head / quote) on the audio – boundaries snap to the
//    narrator's actual breaths instead of being guessed from character counts.
//  • voiceSlice(): per-frame loudness for one clip, used to drive every mouth (amplitude-driven mouth animation).
// ───────────────────────────────────────────────────────────────────────────
const FPS = 30;
const ENV: string = voice.env;
const PAUSES = voice.pauses as [number, number][];
const VOICED = 0.06;

export const envFrame = (f: number): number => {
  if (f < 0 || f >= ENV.length) return 0;
  const c = ENV.charCodeAt(Math.floor(f));
  const v = c <= 57 ? c - 48 : c - 87;
  return v / 35;
};
export const mouthSlice = (f0: number, n: number): string => voice.mouthEnv.slice(Math.max(0, f0), Math.max(0, f0) + n).padEnd(n, "0");
export const voiceSlice = (f0: number, n: number): string => ENV.slice(Math.max(0, f0), Math.max(0, f0) + n).padEnd(n, "0");

/** first / last voiced frame inside [a,b] (frames); falls back to the bounds */
function trim(a: number, b: number): [number, number] {
  let s = a;
  while (s < b && envFrame(s) < VOICED) s++;
  let e = b;
  while (e > s && envFrame(e) < VOICED) e--;
  return [s, Math.min(b, Math.max(e, s))];
}

/**
 * Place `weights.length` consecutive items inside one paragraph [ps,pe] (seconds).
 * Returns absolute-frame cues. Interior boundaries are snapped to the best real pause near the proportional guess.
 */
export function alignItems(ps: number, pe: number, weights: number[]): { start: number; end: number }[] {
  const a = Math.round(ps * FPS);
  const b = Math.round(pe * FPS);
  if (weights.length <= 1) {
    const [s, e] = trim(a, b);
    return [{ start: s, end: e }];
  }
  // spoken-time axis (voiced frames only) → proportional guess of each boundary
  const voiced: number[] = [];
  for (let f = a; f <= b; f++) if (envFrame(f) >= VOICED) voiced.push(f);
  const total = weights.reduce((n, w) => n + w, 0) || 1;
  const pw = PAUSES.filter(([s, e]) => e * FPS > a + 4 && s * FPS < b - 4).map(([s, e]) => ({ s: Math.max(a, Math.round(s * FPS)), e: Math.min(b, Math.round(e * FPS)) }));
  const bounds: number[] = [];
  let acc = 0;
  for (let i = 0; i < weights.length - 1; i++) {
    acc += weights[i];
    const guess = voiced.length ? voiced[Math.min(voiced.length - 1, Math.round((acc / total) * voiced.length))] : a + Math.round(((b - a) * acc) / total);
    const win = Math.max(16, Math.round((b - a) * 0.22));
    let best: number | null = null;
    let bestScore = -1e9;
    for (const p of pw) {
      const mid = (p.s + p.e) / 2;
      const dist = Math.abs(mid - guess);
      if (dist > win) continue;
      const score = (p.e - p.s) * 1.6 - dist * 0.7;
      const prev = bounds[bounds.length - 1];
      if (prev !== undefined && mid <= prev + 8) continue;
      if (score > bestScore) { bestScore = score; best = mid; }
    }
    // A long pause can attract several boundaries. Keep boundaries ordered and
    // reserve at least one frame for each remaining item, even in short clips.
    const previous = bounds.length ? bounds[bounds.length - 1] : a;
    const max = b - (weights.length - 1 - i);
    bounds.push(Math.max(previous + 1, Math.min(max, best !== null ? Math.round(best) : guess)));
  }
  const edges = [a, ...bounds, b];
  const out: { start: number; end: number }[] = [];
  for (let i = 0; i < weights.length; i++) {
    const lo = edges[i];
    const hi = Math.max(lo, edges[i + 1]);
    const [s, e] = trim(lo, hi);
    out.push({ start: s, end: e });
  }
  return out;
}
