import type { Timeline, CamKey } from "./timeline";
import { bubbleWindow, frameOf, geo } from "./perform";
import { clamp, easeInOut, lerp } from "./math";
import { cameraProject, layoutBubbles } from "./bubbles";

// ───────────────────────── automatic camera director ─────────────────────────
function frameShot(tl: Timeline, ids: string[], f: number, solo: number, mul: number): { cx: number; cy: number; z: number } {
  const vis = ids.filter((i) => tl.by[i] && f >= tl.init[i].appear);
  if (!vis.length) return { cx: 960, cy: 560, z: 1 };
  const gs = vis.map((i, k) => ({ g: geo(tl, i, f), w: k === 0 ? 1.4 : 1 }));
  const xs = gs.map((o) => o.g.x);
  const span = Math.max(...xs) - Math.min(...xs);
  const wsum = gs.reduce((n, o) => n + o.w, 0);
  const mx = gs.reduce((n, o) => n + o.g.x * o.w, 0) / wsum;
  const feet = gs.reduce((n, o) => n + o.g.y, 0) / gs.length;
  const z0 = vis.length === 1 ? solo : clamp((1920 * 0.86) / (span + 540), 1.04, 1.5);
  const z = Math.max(1, z0 * mul); // never wider than the painted scene
  const h = 540 / z;
  const lo = feet + 50 - h;
  const hi = feet - 560 + h;
  const cy = clamp((lo + hi) / 2, h - 40, 1080 - h + 40);
  const cx = clamp(mx, tl.scene.bounds.x0 + 960 / z - 60, tl.scene.bounds.x1 - 960 / z + 60);
  return { cx, cy, z };
}

function build(tl: Timeline, mul: Record<string, number>): CamKey[] {
  type Shot = { a: number; b: number; ids: string[]; solo: number; mul: number };
  const shots: Shot[] = [];
  for (const l of tl.lines) {
    const listeners = l.to.filter((n) => tl.by[n]);
    shots.push({ a: l.start - 12, b: l.end + 8, ids: [l.who, ...listeners], solo: 1.34, mul: mul["l" + l.id] ?? 1 });
  }
  for (const e of tl.exch) shots.push({ a: e.f0 - 8, b: e.f1 + 6, ids: [e.from, e.to], solo: 1.3, mul: mul["e" + e.pid + e.f0] ?? 1 });
  for (const id of Object.keys(tl.by)) {
    for (const m of tl.by[id].moves) if (m.kind === "walk" && m.f1 - m.f0 > 36) shots.push({ a: m.f0 - 4, b: m.f1, ids: [id], solo: 1.12, mul: mul["m" + id + m.f0] ?? 1 });
    for (const u of tl.by[id].uses) if (u.kind === "write" || u.kind === "eat" || u.kind === "drink") shots.push({ a: u.f0 - 6, b: u.f1 + 6, ids: [id], solo: 1.3, mul: mul["u" + id + u.f0] ?? 1 });
  }
  shots.sort((p, q) => p.a - q.a);
  const wide = { cx: 960, cy: 560, z: 1 };
  const keys: CamKey[] = [{ f: 0, ...wide }];

  // ── narration cinematography: no shot is ever left on a static wide. Gaps between dialogue/walk shots are filled with
  //    slow push-ins, pull-outs and pans; when the narration NAMES a character the camera goes to him/her.
  const visibleAt = (f: number) => Object.keys(tl.by).filter((i) => f >= tl.init[i].appear);
  const focusOf = (a: number, b: number): string | null => {
    const n = tl.narr.find((x) => x.f1 >= a && x.f0 <= b);
    if (!n) return null;
    for (const id of visibleAt((a + b) >> 1)) {
      const nm = (tl.names[id] ?? "").split(" ")[0];
      if (nm.length >= 3 && n.text.includes(nm)) return id;
    }
    return null;
  };
  type Seg = { a: number; b: number; c0: { cx: number; cy: number; z: number }; c1: { cx: number; cy: number; z: number } };
  const gapSegs = (g0: number, g1: number, salt: number): Seg[] => {
    const out: Seg[] = [];
    let t = g0;
    let i = salt;
    while (g1 - t > 46) {
      let len = 110 + ((i * 37) % 50);
      if (g1 - (t + len) < 46) len = g1 - t;
      const a = t;
      const b = t + len;
      const vis = visibleAt((a + b) >> 1);
      const fid = focusOf(a, b);
      const all = frameShot(tl, vis.length ? vis : Object.keys(tl.by), (a + b) >> 1, 1.12, 1);
      let c0 = all;
      let c1 = all;
      const style = fid ? 1 : i % 4;
      if (style === 0) { c0 = { ...all, z: Math.max(1, all.z * 1.0) }; c1 = { ...all, z: Math.min(1.5, all.z * 1.17) }; }
      else if (style === 1) {
        const id = fid ?? vis[i % Math.max(1, vis.length)];
        const f1 = id ? frameShot(tl, [id], (a + b) >> 1, 1.3, 1) : all;
        const f0 = id ? frameShot(tl, [id], a, 1.18, 1) : all;
        c0 = f0; c1 = { ...f1, z: Math.min(1.45, f1.z * 1.04) };
      } else if (style === 2) {
        const sp = (tl.scene.bounds.x1 - tl.scene.bounds.x0) * 0.1 * (i % 2 ? 1 : -1);
        const z = Math.max(1.1, all.z * 1.08);
        const lim = (x: number) => clamp(x, tl.scene.bounds.x0 + 960 / z - 60, tl.scene.bounds.x1 - 960 / z + 60);
        c0 = { ...all, z, cx: lim(all.cx - sp) }; c1 = { ...all, z, cx: lim(all.cx + sp) };
      } else { c0 = { ...all, z: Math.min(1.45, all.z * 1.2) }; c1 = { ...all, z: Math.max(1, all.z * 1.0) }; }
      out.push({ a, b, c0, c1 });
      t = b;
      i++;
    }
    return out;
  };
  const seq: Seg[] = [];
  let cursor = 0;
  let gi = 0;
  for (const s of shots) {
    const a = Math.max(s.a, cursor + 8);
    const b = Math.max(s.b, a + 10);
    if (a - cursor > 60) seq.push(...gapSegs(cursor + 12, a - 12, gi++));
    const c = frameShot(tl, s.ids, Math.round((a + b) / 2), s.solo, s.mul);
    // A restrained push keeps a long dialogue shot alive without abandoning
    // the speaker/listener framing or cutting away mid-line.
    const push = Math.min(0.05, Math.max(0, b - a - 60) / 6000);
    seq.push({ a, b, c0: c, c1: { ...c, z: Math.min(1.5, c.z + push) } });
    cursor = b;
  }
  if (tl.duration - 50 - cursor > 60) seq.push(...gapSegs(cursor + 12, tl.duration - 50, gi++));
  for (const q of seq) {
    keys.push({ f: q.a, ...q.c0 });
    keys.push({ f: q.b, ...q.c1 });
  }
  keys.push({ f: Math.max(cursor + 20, tl.duration - 50), ...wide, z: 1.04 });
  keys.push({ f: tl.duration, ...wide, z: 1.07 });
  const out: CamKey[] = [];
  for (const k of keys) {
    const prev = out[out.length - 1];
    if (prev && k.f <= prev.f) out.push({ ...k, f: prev.f + 1 });
    else out.push(k);
  }
  return out;
}

export function cameraAt(tl: Timeline, f: number) {
  if (tl.story.key === "film-c01-boat-arrives") {
    // Narrative-motivated shot progression: approach, passengers, the sick
    // elder, mother and child, the exhausted rower, then the family on shore.
    // Cues remain estimates derived from the recording's envelope.
    const cue = (text: string, fallback: number) => tl.narr.find((n) => n.text.includes(text))?.f0 ?? fallback;
    const keys = [
      { f: 0, cx: 1120, cy: 590, z: 1.02 },
      { f: cue("কারও কোলে", 274), cx: 1440, cy: 610, z: 1.12 },
      { f: cue("বুইড়া মানুষ", 402), cx: 1330, cy: 650, z: 1.28 },
      { f: cue("নৌকার এক কোনায়", 540), cx: 1510, cy: 610, z: 1.32 },
      { f: cue("নৌকার বৈঠা হাতে", 630), cx: 1610, cy: 605, z: 1.30 },
      { f: cue("আম্মা উঠানে", 837), cx: 1050, cy: 600, z: 1.06 },
    ];
    let i = 0;
    while (i < keys.length - 1 && f >= keys[i + 1].f) i++;
    if (!i) return { cx: keys[0].cx, cy: keys[0].cy, z: keys[0].z };
    const a = keys[i - 1];
    const b = keys[i];
    const u = easeInOut(clamp((f - b.f) / 36, 0, 1));
    return { cx: lerp(a.cx, b.cx, u), cy: lerp(a.cy, b.cy, u), z: lerp(a.z, b.z, u) };
  }
  // Keep the hazard and Momena in the same readable frame during the rescue.
  if (["film-c17-bamboo-post", "film-c18-return-lesson"].includes(tl.story.key)) return { cx: 1130, cy: 590, z: 0.95 };
  if (tl.story.key === "film-c16-boarding") return { cx: 800, cy: 590, z: 0.82 };
  // Establish the whole school group rather than cutting the leftmost child.
  if (tl.story.key === "film-c15-eleven") return { cx: 620, cy: 590, z: 0.95 };
  if (tl.story.key === "film-c10-storm-begins") return { cx: 850, cy: 590, z: 0.95 };
  // This four-person exchange needs the whole courtyard, including Sohel.
  if (tl.story.key === "film-c08-the-book") return { cx: 1000, cy: 555, z: 1 };
  if (tl.story.key === "film-c25-rowing-lesson") return { cx: 1000, cy: 550, z: 1 };
  const K = tl.camera;
  let i = 0;
  while (i < K.length - 2 && f >= K[i + 1].f) i++;
  const a = K[i];
  const b = K[i + 1] ?? a;
  const u = easeInOut(clamp((f - a.f) / Math.max(1, b.f - a.f), 0, 1));
  return { cx: lerp(a.cx, b.cx, u), cy: lerp(a.cy, b.cy, u), z: lerp(a.z, b.z, u) };
}

/** lines whose speech bubbles cannot be placed safely at some frame of their on-screen life */
export function failingLines(tl: Timeline): { lineId: number; f: number; why: string }[] {
  const bad: { lineId: number; f: number; why: string }[] = [];
  const seen = new Set<string>();
  for (const l of tl.lines) {
    const win = bubbleWindow(tl, l);
    for (let f = win.appear; f <= win.vanish; f += 2) {
      if (f < 0 || f >= tl.duration) continue;
      const cam = cameraAt(tl, f);
      const lay = layoutBubbles(tl, frameOf(tl, f), cameraProject(cam), cam.z);
      for (const x of lay.failed) {
        const k = x.lineId + ":" + Math.floor(f / 24);
        if (!seen.has(k)) {
          seen.add(k);
          bad.push({ lineId: x.lineId, f, why: x.why });
        }
      }
    }
  }
  return bad;
}

/**
 * Build the shot list, then RE-CHECK every bubble against the real camera path.
 * Shots whose bubbles cannot be placed safely are recomposed (pulled back) – never silently accepted.
 */
export function buildCamera(tl: Timeline): CamKey[] {
  const mul: Record<string, number> = {};
  let keys = build(tl, mul);
  tl.camera = keys;
  for (let iter = 0; iter < 6; iter++) {
    const bad = failingLines(tl);
    if (!bad.length) break;
    for (const b of bad) {
      // the bubble may be fine in its own shot but lose its safe spot while the camera glides to the neighbouring shot
      const dn = (k: string) => (mul[k] = Math.max(0.6, (mul[k] ?? 1) * 0.88));
      for (const l of tl.lines) if (b.f >= l.start - 18 && b.f <= l.end + 16) dn("l" + l.id);
      for (const e of tl.exch) if (b.f >= e.f0 - 16 && b.f <= e.f1 + 14) dn("e" + e.pid + e.f0);
      for (const id of Object.keys(tl.by)) {
        for (const u of tl.by[id].uses) if (b.f >= u.f0 - 14 && b.f <= u.f1 + 14) dn("u" + id + u.f0);
        for (const m of tl.by[id].moves) if (m.kind === "walk" && b.f >= m.f0 - 14 && b.f <= m.f1 + 14) dn("m" + id + m.f0);
      }
    }
    tl.recomposed++;
    keys = build(tl, mul);
    tl.camera = keys;
  }
  return keys;
}
