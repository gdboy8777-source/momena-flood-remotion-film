import React from "react";
import type { Layer, SceneDef, Spot } from "../engine/types";
import { Birds, Cloud, Hen, INK, Kash, Palm, Steam, Tree, TinRoof } from "../engine/furniture";
import { frand, shade } from "../engine/math";
import { Bamboo, Cloth, Grass, Hut, SW } from "./world";

const st = (id: string, x: number, y: number, face: -1 | 1, why: string): Spot => ({ id, kind: "stand", x, y, face, why, roles: ["*"] });
const sit = (id: string, x: number, y: number, h: number, face: -1 | 1, why: string): Spot => ({ id, kind: "sit", x, y, seatH: h, face, why, roles: ["*"] });

// ───────────────────────── BG_02 / BG_11 : west paddy field (afternoon / next-year harvest) ─────────────────────────
const RiceRow: React.FC<{ f: number; y: number; x0: number; x1: number; n: number; h: number; c1: string; c2: string; seed: string; head?: string; cut?: [number, number] }> = ({ f, y, x0, x1, n, h, c1, c2, seed, head = "#e3c15a", cut }) => (
  <g stroke={INK} strokeWidth={2} strokeOpacity={0.5}>
    {Array.from({ length: n }).map((_, i) => {
      const x = x0 + (i / n) * (x1 - x0) + frand(seed, i) * 14;
      if (cut && x > cut[0] && x < cut[1]) return <line key={i} x1={x} y1={y} x2={x + 3} y2={y - 8} stroke="#b79a4a" strokeWidth={3} />;
      const sw = Math.sin(f / 22 + i * 0.37 + frand(seed + "p", i) * 3) * (h * 0.09);
      const hh = h * (0.85 + frand(seed + "h", i) * 0.3);
      return (
        <g key={i}>
          <path d={`M ${x},${y} Q ${x + sw * 0.4},${y - hh * 0.6} ${x + sw},${y - hh}`} fill="none" stroke={i % 2 ? c1 : c2} strokeWidth={4} strokeLinecap="round" />
          <path d={`M ${x + sw},${y - hh} q ${10 + sw * 0.2},${hh * 0.08} ${14},${hh * 0.34}`} fill="none" stroke={head} strokeWidth={5} strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

const mkPaddy = (harvest: boolean): SceneDef => {
  const P = harvest
    ? { s0: "#6a5a9a", s1: "#ee8f6a", s2: "#fbd79a", plot: ["#d9a93a", "#e3b94a", "#cf9b32", "#e8c25a"], c1: "#d8a23a", c2: "#e8b94a", head: "#f0c85a", warm: "rgba(255,160,90,0.2)", dark: 0.32 }
    : { s0: "#8fb0c8", s1: "#f1d9a2", s2: "#fde7b0", plot: ["#a9b04a", "#bfbb55", "#98a847", "#cdbf5a"], c1: "#8fa648", c2: "#b3b552", head: "#e3c15a", warm: "rgba(255,226,150,0.14)", dark: 0.22 };
  const tag = harvest ? "h" : "d";
  const Back: SceneDef["Back"] = ({ ctx }) => {
    const f = ctx.f;
    return (
      <g>
        <defs>
          <linearGradient id={`pd-sky-${tag}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={P.s0} />
            <stop offset="0.55" stopColor={P.s1} />
            <stop offset="1" stopColor={P.s2} />
          </linearGradient>
          <linearGradient id={`pd-bund-${tag}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b9996a" />
            <stop offset="1" stopColor="#8f7452" />
          </linearGradient>
        </defs>
        <rect x={-400} y={-300} width={2720} height={820} fill={`url(#pd-sky-${tag})`} />
        <circle cx={harvest ? 1450 : 380} cy={harvest ? 430 : 300} r={harvest ? 300 : 220} fill="#fff0b0" opacity={0.28} />
        <circle cx={harvest ? 1450 : 380} cy={harvest ? 450 : 310} r={harvest ? 70 : 54} fill={harvest ? "#ffd98a" : "#fff3c8"} />
        <Cloud x={500} y={140} f={f} s={1.6} speed={0.07} color={harvest ? "#ffc9ae" : "#fff6e0"} />
        <Cloud x={1400} y={210} f={f} s={1.2} speed={0.05} color={harvest ? "#ffd7c0" : "#fff3d6"} />
        <Birds f={f} y={260} n={5} speed={1.4} color="#3a2f40" />
        {/* far tree line, bamboo grove, two tin-roof houses, palms */}
        <path d="M -400,520 Q 100,470 500,510 T 1300,500 T 2320,508 L 2320,560 L -400,560 Z" fill={harvest ? "#4c5a4a" : "#5c7a52"} stroke={INK} strokeWidth={4} />
        {Array.from({ length: 16 }).map((_, i) => (
          <circle key={i} cx={-300 + i * 160} cy={500 + frand("pf", i) * 16} r={40 + frand("pfr", i) * 24} fill={harvest ? "#43523f" : "#557549"} />
        ))}
        <Palm x={260} y={540} h={250} f={f} lean={14} />
        <Palm x={340} y={546} h={210} f={f} ph={2} lean={-12} />
        <Palm x={1620} y={540} h={270} f={f} ph={1} lean={-10} />
        <Bamboo x={1000} y={560} h={300} f={f} n={5} ph={1} />
        <Hut x={640} y={555} w={150} h={80} wall="#cdb48c" roof="#8895a2" f={f} smoke />
        <Hut x={1760} y={556} w={130} h={74} wall="#c4a67e" roof="#7b8794" f={f} />
        {/* rice plots, receding in perspective */}
        <rect x={-400} y={556} width={2720} height={260} fill={shade(P.plot[0], -20)} />
        {[0, 1, 2, 3].map((k) => {
          const y = 600 + k * 62;
          return (
            <g key={k}>
              <rect x={-400} y={y - 30} width={2720} height={66} fill={P.plot[k]} />
              <rect x={-400} y={y + 34} width={2720} height={9} fill="#7b6445" stroke={INK} strokeWidth={2} />
              <RiceRow f={f} y={y + 28} x0={-300} x1={2220} n={96} h={34 + k * 9} c1={P.c1} c2={P.c2} seed={`rr${tag}${k}`} head={P.head} cut={harvest && k >= 2 ? [200 + k * 200, 1000 + k * 80] : undefined} />
            </g>
          );
        })}
        {/* drainage ditch + water glints */}
        <path d="M -400,840 Q 400,826 1000,842 T 2320,832" fill="none" stroke="#7aa2b4" strokeWidth={16} opacity={0.7} />
        <path d="M -400,840 Q 400,826 1000,842 T 2320,832" fill="none" stroke="#ffffff" strokeWidth={2.5} opacity={0.5} strokeDasharray="30 70" strokeDashoffset={-f * 0.5} />
        {/* the earthen field bund (the walking path) */}
        <path d="M -400,850 L 2320,850 L 2320,1100 L -400,1100 Z" fill={`url(#pd-bund-${tag})`} stroke={INK} strokeWidth={SW} />
        <g stroke={INK} strokeOpacity={0.2} strokeWidth={3} fill="none">
          {Array.from({ length: 22 }).map((_, i) => (
            <path key={i} d={`M ${-300 + frand("pb", i) * 2400},${880 + frand("pby", i) * 180} q 30,-9 60,0`} />
          ))}
        </g>
        <g fill="#7d6847" opacity={0.55}>
          {[300, 840, 1500].map((x, i) => (
            <ellipse key={i} cx={x} cy={1000 + i * 12} rx={72} ry={12} />
          ))}
        </g>
        {/* scarecrow made from an old shirt */}
        {!harvest && (
          <g transform="translate(1500,700)">
            <line x1={0} y1={-130} x2={0} y2={50} stroke="#7a5a3c" strokeWidth={8} strokeLinecap="round" />
            <line x1={-60} y1={-90} x2={60} y2={-90} stroke="#7a5a3c" strokeWidth={7} strokeLinecap="round" />
            <path d="M -56,-92 L -26,-100 L -22,-30 L 22,-30 L 26,-100 L 56,-92 L 50,-70 L 30,-72 L 28,-20 L -28,-20 L -30,-72 L -50,-70 Z" fill="#9fb0c4" stroke={INK} strokeWidth={3} transform={`rotate(${Math.sin(f / 26) * 2},0,-90)`} />
            <circle cx={0} cy={-142} r={22} fill="#e2c9a0" stroke={INK} strokeWidth={3.5} />
            <path d="M -26,-150 L 0,-186 L 26,-150 Z" fill="#c9a95a" stroke={INK} strokeWidth={3} />
          </g>
        )}
        {harvest && (
          <g>
            {/* stacked sheaves + threshing mat in the background */}
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${1700 + i * 86},${720 + (i % 2) * 8})`}>
                <path d="M -30,0 L -20,-90 L 0,-110 L 20,-90 L 30,0 Z" fill="#d9a93a" stroke={INK} strokeWidth={4} />
                <line x1={-12} y1={-80} x2={-16} y2={-6} stroke={INK} strokeOpacity={0.35} strokeWidth={3} />
                <line x1={8} y1={-90} x2={14} y2={-6} stroke={INK} strokeOpacity={0.35} strokeWidth={3} />
                <rect x={-26} y={-40} width={52} height={7} fill="#b5423a" />
              </g>
            ))}
          </g>
        )}
      </g>
    );
  };
  const layers: SceneDef["layers"] = (ctx) => {
    const out: Layer[] = [];
    if (harvest) {
      out.push({
        key: "sacks",
        y: 944,
        node: (
          <g>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const row = i < 3 ? 0 : 1;
              const col = i < 3 ? i : i - 3;
              const x = 1160 + col * 86 + row * 43;
              const y = 946 - row * 62;
              return (
                <g key={i} transform={`translate(${x},${y})`}>
                  <path d="M -38,0 Q -46,-46 -28,-72 L 28,-72 Q 46,-46 38,0 Z" fill="#e0cba0" stroke={INK} strokeWidth={4.5} />
                  <path d="M -26,-72 q 26,-18 52,0" fill="#cdb585" stroke={INK} strokeWidth={4} />
                  <line x1={-30} y1={-60} x2={30} y2={-60} stroke="#b5423a" strokeWidth={5} />
                  <path d="M -22,-30 q 22,10 44,0" fill="none" stroke={INK} strokeOpacity={0.3} strokeWidth={3} />
                </g>
              );
            })}
          </g>
        ),
      });
    }
    out.push({
      key: "foreground-bundle",
      y: 1010,
      node: (
        <g>
          <path d={`M 120,1010 q 60,-20 130,-6 q -50,24 -130,6 Z`} fill="#d9b04a" stroke={INK} strokeWidth={3.5} />
          <path d={`M 150,1000 l 30,-18 M 200,1004 l 40,-22`} stroke={INK} strokeOpacity={0.4} strokeWidth={3} />
        </g>
      ),
    });
    void ctx;
    return out;
  };
  const Front: SceneDef["Front"] = ({ ctx }) => (
    <g>
      <RiceRow f={ctx.f} y={1100} x0={-100} x1={2020} n={70} h={150} c1={P.c1} c2={P.c2} seed={`rf${tag}`} head={P.head} cut={harvest ? [300, 1900] : undefined} />
    </g>
  );
  return {
    id: (harvest ? "paddy-harvest" : "paddy") as SceneDef["id"],
    name: harvest ? "ধান কাটার মাঠ" : "পশ্চিমের ধানখেত",
    en: harvest ? "Harvest field" : "West paddy field",
    blurb: "পাকা ধান, আল, ডোবা, বাঁশঝাড়, টিনের ঘর",
    time: harvest ? "সন্ধ্যা" : "বিকেল",
    floor: { y0: 860, y1: 1030, s0: 0.92, s1: 1.06 },
    bounds: { x0: 0, x1: 1920 },
    spots: [
      st("bund-A", 760, 905, 1, "আলের পথে"),
      st("bund-B", 1010, 935, -1, "আলের ওপর"),
      st("bund-C", 1320, 920, -1, "আলের ডান দিকে"),
      st("field-edge", 520, 890, 1, "ধানখেতের কিনারায়"),
      st("sacks", 1060, 962, 1, "ধানের বস্তার পাশে"),
      st("bund-far", 1560, 905, -1, "আলের শেষ প্রান্তে"),
    ],
    blocked: harvest ? [{ x: 1110, y: 880, w: 330, h: 80 }] : [],
    points: { field: { x: 700, y: 700 }, sky: { x: 900, y: 220 }, sun: { x: harvest ? 1450 : 380, y: 330 }, sacks: { x: 1250, y: 900 }, house: { x: 1760, y: 640 } },
    entrances: { right: { x: 2040, y: 940 }, left: { x: -120, y: 940 } },
    Back,
    layers,
    Front,
    grade: { warm: P.warm, dark: P.dark },
  };
};

export const paddy = mkPaddy(false);
export const paddyHarvest = mkPaddy(true);

// ───────────────────────── BG_03 / BG_10 : family veranda — hookah corner + ledger almirah ─────────────────────────
const verandaBack: SceneDef["Back"] = ({ ctx }) => {
  const f = ctx.f;
  return (
    <g>
      <defs>
        <linearGradient id="vr-out" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bcd0d8" />
          <stop offset="1" stopColor="#f2e3b6" />
        </linearGradient>
        <linearGradient id="vr-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8896a" />
          <stop offset="1" stopColor="#7e6247" />
        </linearGradient>
      </defs>
      {/* the bright courtyard beyond the veranda opening (right) */}
      <rect x={-400} y={-300} width={2720} height={1200} fill="url(#vr-out)" />
      <rect x={1000} y={120} width={900} height={640} fill="#dff0d8" stroke={INK} strokeWidth={SW} />
      <rect x={1000} y={120} width={900} height={640} fill="url(#vr-out)" />
      <Cloud x={1300} y={220} f={f} s={0.8} speed={0.05} color="#fff6e0" />
      <path d="M 1000,520 Q 1300,490 1900,520 L 1900,640 L 1000,640 Z" fill="#a9b04a" />
      <Tree x={1500} y={640} s={1.0} f={f} ph={1} />
      <Palm x={1790} y={650} h={300} f={f} lean={-10} />
      <rect x={1000} y={640} width={900} height={120} fill="#b9996a" />
      <Hen x={1280} y={730} f={f} s={0.7} wander={60} />
      {/* clipped to the opening via frame beams */}
      <rect x={-400} y={-300} width={1400} height={1100} fill="#d9c7a6" stroke="none" />
      <rect x={1900} y={-300} width={600} height={1100} fill="#d9c7a6" />
      <rect x={-400} y={-300} width={2900} height={430} fill="#c9b390" />
      {/* wall texture */}
      <g stroke={INK} strokeOpacity={0.1} strokeWidth={3}>
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={-300 + i * 90} x2={-300 + i * 90} y1={140} y2={760} />
        ))}
      </g>
      <rect x={-400} y={620} width={1400} height={180} fill="#b99a74" />
      {/* roof beam and rafters */}
      <rect x={-400} y={96} width={2800} height={42} fill="#6b4a2e" stroke={INK} strokeWidth={SW} />
      <rect x={-400} y={20} width={2800} height={80} fill="#8c9aa6" stroke={INK} strokeWidth={SW} />
      <g stroke={INK} strokeOpacity={0.35} strokeWidth={3}>
        {Array.from({ length: 30 }).map((_, i) => (
          <line key={i} x1={-380 + i * 94} x2={-380 + i * 94} y1={24} y2={96} />
        ))}
      </g>
      {/* big timber posts (the father's fixed spatial anchor is the left post) */}
      <rect x={880} y={130} width={44} height={680} fill="#8a6644" stroke={INK} strokeWidth={SW} />
      <rect x={1880} y={130} width={44} height={680} fill="#8a6644" stroke={INK} strokeWidth={SW} />
      <rect x={470} y={130} width={36} height={680} fill="#7f5e3e" stroke={INK} strokeWidth={SW} />
      {/* wooden almirah (ledger cupboard), left */}
      <g>
        <rect x={20} y={250} width={340} height={550} fill="#7b5636" stroke={INK} strokeWidth={SW} />
        <rect x={40} y={270} width={140} height={300} fill="#8c6642" stroke={INK} strokeWidth={4} />
        <rect x={200} y={270} width={140} height={300} fill="#8c6642" stroke={INK} strokeWidth={4} />
        <rect x={40} y={590} width={300} height={190} fill="#6e4b2e" stroke={INK} strokeWidth={4} />
        <line x1={190} y1={590} x2={190} y2={780} stroke={INK} strokeWidth={4} />
        <circle cx={168} cy={420} r={7} fill="#e3a83b" stroke={INK} strokeWidth={2.5} />
        <circle cx={212} cy={420} r={7} fill="#e3a83b" stroke={INK} strokeWidth={2.5} />
        {/* the blue ledger sticking out of the lower shelf */}
        <rect x={60} y={680} width={110} height={60} fill="#3b6ea5" stroke={INK} strokeWidth={4} />
        <rect x={64} y={684} width={20} height={52} fill="#2b5280" />
        <rect x={210} y={690} width={110} height={50} fill="#9aa27a" stroke={INK} strokeWidth={4} />
      </g>
      {/* calendar (no legible micro text) + shelf with brass pot */}
      <rect x={640} y={250} width={90} height={130} fill="#fffaf0" stroke={INK} strokeWidth={4} />
      <rect x={640} y={250} width={90} height={38} fill="#d9503f" stroke={INK} strokeWidth={4} />
      <g stroke={INK} strokeOpacity={0.4} strokeWidth={3}>
        {[0, 1, 2, 3].map((r) => (
          <line key={r} x1={650} x2={720} y1={308 + r * 18} y2={308 + r * 18} />
        ))}
      </g>
      <rect x={560} y={440} width={260} height={16} fill="#6b4a2e" stroke={INK} strokeWidth={4} />
      <ellipse cx={620} cy={420} rx={26} ry={22} fill="#d6a63a" stroke={INK} strokeWidth={4} />
      <rect x={700} y={400} width={40} height={40} fill="#c25a3a" stroke={INK} strokeWidth={4} />
      <Cloth x={760} y={170} f={f} color="#d9d2c0" w={60} h={110} ph={1} />
      {/* veranda floor + woven bamboo mat */}
      <rect x={-400} y={800} width={2720} height={400} fill="url(#vr-floor)" stroke={INK} strokeWidth={SW} />
      <g stroke={INK} strokeOpacity={0.15} strokeWidth={3}>
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1={-300 + i * 220} y1={800} x2={-380 + i * 240} y2={1100} />
        ))}
      </g>
      <path d="M 700,880 L 1150,880 L 1210,990 L 640,990 Z" fill="#c9b27a" stroke={INK} strokeWidth={SW} />
      <g stroke={INK} strokeOpacity={0.28} strokeWidth={3}>
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={720 + i * 50} y1={882} x2={670 + i * 62} y2={988} />
        ))}
        {[910, 940, 970].map((y) => (
          <line key={y} x1={690} x2={1170} y1={y} y2={y} />
        ))}
      </g>
    </g>
  );
};

const verandaLayers: SceneDef["layers"] = (ctx) => {
  const f = ctx.f;
  return [
    {
      key: "hookah",
      y: 905,
      node: (
        <g transform="translate(930,902)">
          <ellipse cx={0} cy={4} rx={34} ry={8} fill="#000" opacity={0.18} />
          <path d="M -24,0 Q -34,-34 -14,-52 L 14,-52 Q 34,-34 24,0 Z" fill="#c9a24a" stroke={INK} strokeWidth={4.5} />
          <rect x={-8} y={-96} width={16} height={46} fill="#8a5a38" stroke={INK} strokeWidth={4} />
          <path d="M -16,-98 L 16,-98 L 10,-116 L -10,-116 Z" fill="#c25a3a" stroke={INK} strokeWidth={4} />
          <path d="M 16,-60 Q 70,-60 84,-20" fill="none" stroke="#7a3d4d" strokeWidth={7} strokeLinecap="round" />
          <g opacity={0.5} fill="#e8e3df">
            {[0, 1, 2].map((i) => {
              const t = (f / 50 + i / 3) % 1;
              return <circle key={i} cx={Math.sin(t * 5 + i) * 10} cy={-120 - t * 90} r={8 + t * 18} opacity={1 - t} />;
            })}
          </g>
        </g>
      ),
    },
    {
      key: "matka",
      y: 835,
      node: (
        <g transform="translate(545,818)">
          <path d="M -34,0 Q -52,-46 -22,-86 L 22,-86 Q 52,-46 34,0 Z" fill="#b5653a" stroke={INK} strokeWidth={5} />
          <rect x={-24} y={-100} width={48} height={16} rx={6} fill="#9a4f2e" stroke={INK} strokeWidth={4} />
        </g>
      ),
    },
    {
      key: "table",
      y: 872,
      node: (
        <g transform="translate(500,870)">
          <rect x={-120} y={-80} width={240} height={14} rx={4} fill="#a4713f" stroke={INK} strokeWidth={5} />
          {[-104, 92].map((x) => (
            <rect key={x} x={x} y={-66} width={12} height={66} fill="#7a4d2e" stroke={INK} strokeWidth={4} />
          ))}
        </g>
      ),
    },
  ];
};

export const veranda: SceneDef = {
  id: "veranda" as SceneDef["id"],
  name: "বারান্দা",
  en: "Family veranda",
  blurb: "কাঠের খুঁটি, হুঁকা, আলমারি, নীল খাতা, উঠানের আলো",
  time: "বিকেল",
  floor: { y0: 800, y1: 1020, s0: 0.92, s1: 1.06 },
  bounds: { x0: 0, x1: 1920 },
  spots: [
    sit("chair", 930, 880, 58, -1, "খুঁটির পাশে নিজের জায়গায় বসে হুঁকা টানছে"),
    sit("mat", 1010, 960, 22, -1, "পাটির ওপর বসে"),
    sit("table-seat", 500, 905, 56, 1, "টেবিলের পাশে বসে"),
    st("v-A", 1240, 935, -1, "বারান্দার সামনে দাঁড়িয়ে"),
    st("v-B", 1450, 960, -1, "উঠানের দিকে"),
    st("almirah", 400, 860, -1, "আলমারির সামনে"),
    st("v-door", 700, 835, 1, "বারান্দার ভেতরে"),
  ],
  blocked: [
    { x: 20, y: 250, w: 340, h: 560 },
    { x: 380, y: 800, w: 240, h: 90 },
  ],
  points: { yard: { x: 1500, y: 620 }, almirah: { x: 190, y: 600 }, hookah: { x: 930, y: 800 }, sky: { x: 1300, y: 200 } },
  entrances: { right: { x: 2040, y: 960 }, left: { x: -120, y: 900 } },
  Back: verandaBack,
  layers: verandaLayers,
  grade: { warm: "rgba(255,214,150,0.14)", dark: 0.3 },
};

// ───────────────────────── BG_04 : Momena's modest, maintained courtyard (overcast) ─────────────────────────
const momenaBack: SceneDef["Back"] = ({ ctx }) => {
  const f = ctx.f;
  return (
    <g>
      <defs>
        <linearGradient id="mo-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#aab7c2" />
          <stop offset="1" stopColor="#e4e0d2" />
        </linearGradient>
        <linearGradient id="mo-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b79c76" />
          <stop offset="1" stopColor="#947a58" />
        </linearGradient>
      </defs>
      <rect x={-400} y={-300} width={2720} height={900} fill="url(#mo-sky)" />
      <Cloud x={400} y={150} f={f} s={1.8} speed={0.06} color="#d4d8dc" />
      <Cloud x={1300} y={100} f={f} s={1.4} speed={0.05} color="#cfd3d9" />
      <path d="M -400,560 Q 100,500 600,540 T 1500,520 T 2320,540 L 2320,640 L -400,640 Z" fill="#74906a" stroke={INK} strokeWidth={4} />
      <Palm x={1650} y={600} h={330} f={f} lean={-14} />
      <Bamboo x={1180} y={640} h={360} f={f} n={5} />
      <Tree x={260} y={650} s={1.05} f={f} ph={2} color="#5d8a52" />
      <rect x={-400} y={620} width={2720} height={500} fill="url(#mo-ground)" />
      {/* the small mud house with a patch-repaired tin roof */}
      <g>
        <rect x={420} y={380} width={560} height={430} fill="#c9a97f" stroke={INK} strokeWidth={SW} />
        <rect x={420} y={700} width={560} height={110} fill="#a98a62" opacity={0.7} />
        <g stroke={INK} strokeOpacity={0.12} strokeWidth={3}>
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={450 + i * 46} x2={450 + i * 46} y1={400} y2={800} />
          ))}
        </g>
        <path d="M 360,392 L 480,240 L 920,240 L 1040,392 Z" fill="#8f9aa6" stroke={INK} strokeWidth={SW} />
        <path d="M 600,392 L 640,252 L 760,252 L 780,392 Z" fill="#b5653a" stroke={INK} strokeWidth={4} />
        <path d="M 820,300 L 900,300 L 920,360 L 810,360 Z" fill="#a8b3bd" stroke={INK} strokeWidth={4} />
        <g stroke={INK} strokeOpacity={0.3} strokeWidth={3.5}>
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={i} x1={376 + i * 62} y1={390} x2={490 + i * 42} y2={246} />
          ))}
        </g>
        <rect x={420} y={392} width={560} height={26} fill="#6b4a2e" stroke={INK} strokeWidth={SW} />
        <rect x={560} y={500} width={110} height={310} fill="#6b4a2e" stroke={INK} strokeWidth={SW} />
        <rect x={780} y={500} width={110} height={100} fill="#3b4258" stroke={INK} strokeWidth={SW} />
        <line x1={835} y1={500} x2={835} y2={600} stroke={INK} strokeWidth={4} />
        {/* water dripping from one roof corner */}
        {[0, 1].map((i) => {
          const t = ((f + i * 17) % 34) / 34;
          return <ellipse key={i} cx={430} cy={420 + t * 340} rx={3} ry={6} fill="#9fc1de" opacity={t < 0.98 ? 0.8 : 0} />;
        })}
        <rect x={400} y={806} width={600} height={30} fill="#9a7f5e" stroke={INK} strokeWidth={SW} />
      </g>
      {/* A small sewing table holds the mending when she stands. */}
      <g>
        <rect x={560} y={754} width={140} height={16} rx={3} fill="#986c43" stroke={INK} strokeWidth={4} />
        <rect x={575} y={770} width={12} height={120} fill="#795435" stroke={INK} strokeWidth={3} />
        <rect x={678} y={770} width={12} height={120} fill="#795435" stroke={INK} strokeWidth={3} />
      </g>
      {/* clothes line with drying saris */}
      <line x1={90} y1={470} x2={420} y2={440} stroke={INK} strokeWidth={4} />
      <rect x={80} y={450} width={12} height={380} fill="#7a5a3c" stroke={INK} strokeWidth={4} />
      <Cloth x={140} y={462} f={f} color="#8e5a6b" w={70} h={120} ph={0.3} />
      <Cloth x={240} y={456} f={f} color="#9aa8b5" w={64} h={100} ph={1.3} />
      <Cloth x={330} y={448} f={f} color="#e8e2d2" w={44} h={60} ph={2.1} />
      {/* bamboo fence (woven) and a low gate */}
      <g>
        {Array.from({ length: 22 }).map((_, i) => (
          <rect key={i} x={1060 + i * 38} y={760 - (i % 3) * 6} width={11} height={110} rx={3} fill={i % 2 ? "#b9a05a" : "#c9b36a"} stroke={INK} strokeWidth={3.5} />
        ))}
        <rect x={1060} y={790} width={840} height={11} fill="#7a5a3c" stroke={INK} strokeWidth={3.5} />
        <rect x={1060} y={836} width={840} height={11} fill="#7a5a3c" stroke={INK} strokeWidth={3.5} />
      </g>
      {/* earthen stove + clay pots + firewood */}
      <g transform="translate(1560,830)">
        <path d="M -70,0 L -56,-70 L 56,-70 L 70,0 Z" fill="#b5754a" stroke={INK} strokeWidth={SW} />
        <ellipse cx={0} cy={-70} rx={56} ry={13} fill="#3b2a24" stroke={INK} strokeWidth={4} />
        <path d="M -44,-72 Q -50,-118 -22,-120 L 22,-120 Q 50,-118 44,-72 Z" fill="#8a8f98" stroke={INK} strokeWidth={4.5} />
        <ellipse cx={0} cy={-120} rx={24} ry={7} fill="#6f757e" stroke={INK} strokeWidth={3} />
        <Steam x={0} y={-130} f={f} n={3} color="#f1ece6" />
      </g>
      {[0, 1, 2].map((i) => (
        <path key={i} transform={`translate(${1700 + i * 62},${860})`} d="M -22,0 Q -34,-34 -14,-56 L 14,-56 Q 34,-34 22,0 Z" fill={["#b5653a", "#a0522d", "#c4743f"][i]} stroke={INK} strokeWidth={4.5} />
      ))}
      <g transform="translate(1840,850)">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={-34} y={-i * 14} width={72} height={12} rx={6} fill="#8a5a38" stroke={INK} strokeWidth={3.5} transform={`rotate(${(i % 2) * 3})`} />
        ))}
      </g>
      {/* handpump + small chicken pen */}
      <g transform="translate(1000,850)">
        <rect x={-14} y={-130} width={28} height={130} fill="#4f6f8a" stroke={INK} strokeWidth={SW} />
        <rect x={-50} y={-146} width={70} height={16} rx={6} fill="#4f6f8a" stroke={INK} strokeWidth={4} transform={`rotate(${Math.sin(f / 40) * 1.5},-14,-138)`} />
        <path d="M 14,-60 L 50,-48 L 50,-36 L 14,-40 Z" fill="#4f6f8a" stroke={INK} strokeWidth={3.5} />
      </g>
      <Hen x={1400} y={900} f={f} s={0.75} wander={90} />
      <Hen x={1480} y={915} f={f} s={0.5} ph={2} wander={60} chick />
      <Grass x0={-300} x1={2200} y={880} n={46} f={f} seed="mog" color="#7a9a52" hh={22} />
    </g>
  );
};

export const momenaYard: SceneDef = {
  id: "momena-yard" as SceneDef["id"],
  name: "মোমেনার উঠান",
  en: "Momena's courtyard",
  blurb: "ছোট মাটির ঘর, তালি-দেওয়া টিন, বাঁশের বেড়া, চুলা, কলপাড়",
  time: "মেঘলা সকাল",
  floor: { y0: 840, y1: 1030, s0: 0.94, s1: 1.06 },
  bounds: { x0: 0, x1: 1920 },
  spots: [
    sit("stool", 700, 925, 40, 1, "উঠানে মোড়ায় বসে সেলাই করছে"),
    st("doorstep", 620, 845, 1, "ঘরের দরজায়"),
    st("gate-A", 1250, 950, -1, "বেড়ার গেটের কাছে"),
    st("gate-B", 1380, 975, -1, "গেটের ভেতরে"),
    st("yard-mid", 950, 955, -1, "উঠানের মাঝখানে"),
    st("stove", 1480, 905, -1, "চুলার পাশে"),
  ],
  blocked: [
    { x: 400, y: 380, w: 620, h: 440 },
    { x: 1520, y: 760, w: 110, h: 100 },
    { x: 980, y: 740, w: 40, h: 112 },
  ],
  points: { door: { x: 620, y: 650 }, sky: { x: 900, y: 200 }, stove: { x: 1560, y: 760 }, "cloth-rest": { x: 630, y: 720 } },
  entrances: { right: { x: 2040, y: 970 }, left: { x: -120, y: 950 } },
  Back: momenaBack,
  layers: () => [],
  grade: { warm: "rgba(190,205,220,0.10)", dark: 0.22 },
};

void Kash;
void TinRoof;
void Hut;
