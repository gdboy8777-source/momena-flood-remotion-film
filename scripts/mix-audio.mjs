// Synthesises the quiet environmental ambience + one-shot SFX bed from film-manifest.json (no copyrighted samples).
// Output: out/sfx.wav (mono 24 kHz 16-bit). Mixed under the narration + very low BGM by ffmpeg in the workflow.
import { readFileSync, writeFileSync, mkdirSync } from "fs";

const M = JSON.parse(readFileSync("film-manifest.json", "utf8"));
const SR = 24000;
const total = Math.ceil((M.frames / M.fps + 1) * SR);
const out = new Float32Array(total);
let seed = 12345;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const noise = () => rnd() * 2 - 1;

function lp(a) { let y = 0; return (x) => (y += a * (x - y)); }
function layer(tag, t0, dur, add) {
  const n = Math.floor(dur * SR), s0 = Math.floor(t0 * SR);
  const fade = Math.min(SR * 1.2, n / 2);
  const g = (i) => Math.min(1, i / fade, (n - i) / fade);
  const put = (i, v) => { const k = s0 + i; if (k >= 0 && k < total) out[k] += v * g(i); };
  const noiseBed = (cut, amp, lfoHz = 0.25, lfoDepth = 0.4) => {
    const f1 = lp(cut), f2 = lp(cut);
    const ph = rnd() * 6;
    for (let i = 0; i < n; i++) put(i, f2(f1(noise())) * amp * (1 + lfoDepth * Math.sin(ph + (2 * Math.PI * lfoHz * i) / SR)) * 4);
  };
  const bursts = (rate, make) => { // rate = events/sec
    for (let t = rnd() / rate; t < dur; t += (0.4 + rnd() * 1.2) / rate) make(Math.floor(t * SR));
  };
  const chirp = (i0, f0, f1, len, amp) => { for (let k = 0; k < len * SR; k++) { const u = k / (len * SR); const f = f0 + (f1 - f0) * u; put(i0 + k, Math.sin(2 * Math.PI * f * (k / SR)) * Math.sin(Math.PI * u) * amp); } };
  switch (tag) {
    case "water": noiseBed(0.03, 0.05, 0.3, 0.5); bursts(0.6, (i) => chirp(i, 220, 120, 0.16, 0.012)); break;
    case "water-soft": noiseBed(0.02, 0.035, 0.2, 0.5); break;
    case "river-rush": noiseBed(0.06, 0.07, 0.15, 0.25); break;
    case "rain": { const f = lp(0.5), h = lp(0.02); for (let i = 0; i < n; i++) { const x = noise(); put(i, (f(x) - h(x)) * 0.09); } break; }
    case "rain-low": { const f = lp(0.4), h = lp(0.02); for (let i = 0; i < n; i++) { const x = noise(); put(i, (f(x) - h(x)) * 0.045); } break; }
    case "rain-far": { const f = lp(0.25), h = lp(0.02); for (let i = 0; i < n; i++) { const x = noise(); put(i, (f(x) - h(x)) * 0.02); } break; }
    case "wind": noiseBed(0.012, 0.06, 0.11, 0.7); break;
    case "wind-soft": noiseBed(0.01, 0.035, 0.09, 0.7); break;
    case "rustle": { const f = lp(0.35), h = lp(0.05); for (let i = 0; i < n; i++) { const x = noise(); put(i, (f(x) - h(x)) * 0.03 * (0.5 + 0.5 * Math.sin(i / SR * 0.8))); } break; }
    case "birds-dawn": case "birds-day": case "birds-eve": {
      const rate = tag === "birds-day" ? 0.9 : tag === "birds-dawn" ? 1.2 : 0.6;
      bursts(rate, (i) => { const f0 = 2200 + rnd() * 2600; const m = 1 + Math.floor(rnd() * 4); for (let k = 0; k < m; k++) chirp(i + Math.floor(k * 0.11 * SR), f0, f0 * (0.8 + rnd() * 0.6), 0.07 + rnd() * 0.05, 0.012); });
      break; }
    case "crickets-low": for (let i = 0; i < n; i++) { const t = i / SR; const gate = Math.sin(2 * Math.PI * 38 * t) > 0.2 && Math.sin(2 * Math.PI * 1.3 * t) > -0.2 ? 1 : 0; put(i, Math.sin(2 * Math.PI * 4300 * t) * gate * 0.004); } break;
    case "hens": bursts(0.35, (i) => { for (let k = 0; k < 0.18 * SR; k++) { const u = k / (0.18 * SR); put(i + k, Math.sin(2 * Math.PI * (520 - 220 * u) * (k / SR)) * (1 - u) * 0.01 * (0.6 + 0.4 * noise())); } }); break;
    case "hookah": bursts(0.5, (i) => chirp(i, 140, 320, 0.09, 0.02)); noiseBed(0.01, 0.012); break;
    case "oar": bursts(0.45, (i) => { const f = lp(0.12); for (let k = 0; k < 0.5 * SR; k++) { const u = k / (0.5 * SR); put(i + k, f(noise()) * (1 - u) * 0.05); } chirp(i + Math.floor(0.3 * SR), 170, 210, 0.2, 0.004); }); break;
    case "splash-soft": bursts(0.3, (i) => { const f = lp(0.2); for (let k = 0; k < 0.4 * SR; k++) put(i + k, f(noise()) * (1 - k / (0.4 * SR)) * 0.04); }); break;
    default: break; // e.g. azan-hush: intentionally silent
  }
}
function oneShot(name, t) {
  const s0 = Math.floor(t * SR);
  const put = (i, v) => { const k = s0 + i; if (k >= 0 && k < total) out[k] += v; };
  if (name === "thunder") { const f = lp(0.015), f2 = lp(0.05); const L = 3.6 * SR; for (let i = 0; i < L; i++) { const u = i / L; put(i, f2(f(noise())) * 14 * Math.exp(-u * 3.2) * (1 + 0.5 * Math.sin(u * 40)) * 0.05); } }
  if (name === "bump") { for (let i = 0; i < 0.5 * SR; i++) { const u = i / (0.5 * SR); put(i, Math.sin(2 * Math.PI * 80 * (i / SR)) * Math.exp(-u * 7) * 0.12); } }
  if (name === "splash") { const f = lp(0.25); for (let i = 0; i < 0.8 * SR; i++) put(i, f(noise()) * Math.exp(-i / SR * 5) * 0.12); }
}
for (const c of M.clips) {
  for (const tag of c.amb) layer(tag, c.start, c.dur, true);
  for (const s of c.sfx) oneShot(s.n, c.start + s.at);
}
// soft limiter + 16-bit
const pcm = Buffer.alloc(total * 2 + 44);
const hdr = Buffer.alloc(44);
hdr.write("RIFF", 0); hdr.writeUInt32LE(36 + total * 2, 4); hdr.write("WAVEfmt ", 8); hdr.writeUInt32LE(16, 16); hdr.writeUInt16LE(1, 20); hdr.writeUInt16LE(1, 22);
hdr.writeUInt32LE(SR, 24); hdr.writeUInt32LE(SR * 2, 28); hdr.writeUInt16LE(2, 32); hdr.writeUInt16LE(16, 34); hdr.write("data", 36); hdr.writeUInt32LE(total * 2, 40);
hdr.copy(pcm, 0);
let peak = 0;
for (let i = 0; i < total; i++) { const v = Math.tanh(out[i] * 2.2) * 0.5; peak = Math.max(peak, Math.abs(v)); pcm.writeInt16LE(Math.round(v * 32767), 44 + i * 2); }
mkdirSync("out", { recursive: true });
writeFileSync("out/sfx.wav", pcm);
console.log("sfx bed written, peak", peak.toFixed(3), "seconds", (total / SR).toFixed(1));
