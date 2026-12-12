import React from "react";
import type { Layer, SceneDef, Spot } from "../engine/types";
import { Birds, Cloud, INK, Sign, Tree, BananaPlant } from "../engine/furniture";
import { frand, shade } from "../engine/math";
import { Bamboo, CargoBoat, Cloth, Debris, FarVillage, Flow, Grass, RainSheet, WaterSheet, SW } from "./world";

const bob = (f: number) => Math.sin(f / 26) * 3 + Math.sin(f / 11) * 1;

// ───────────────────────── BG_01 / BG_07 : flooded family courtyard (dawn + storm night) ─────────────────────────
const DECK = 872;
const BOAT_CX = 1500;
const BOAT_LEN = 820;

const yardSpots = (): Spot[] => {
  const seat = (id: string, x: number, y: number, face: -1 | 1): Spot => ({ id, kind: "sit", x, y, seatH: 54, face, why: "নৌকার পাটাতনে বসেছে", roles: ["*"], floats: true });
  return [
    { id: "v-door", kind: "stand", x: 560, y: 838, face: 1, why: "ঘরের দরজায়", roles: ["*"] },
    { id: "v-edge", kind: "stand", x: 700, y: 856, face: 1, why: "বারান্দার কিনারায়", roles: ["*"] },
    { id: "v-low", kind: "stand", x: 450, y: 872, face: 1, why: "বারান্দার নিচু ধাপে", roles: ["*"] },
    { id: "v-far", kind: "stand", x: 360, y: 846, face: 1, why: "বারান্দার বাঁ দিকে", roles: ["*"] },
    { id: "steps-bottom", kind: "stand", x: 905, y: 955, face: 1, why: "সিঁড়ির নিচে, হাঁটুপানিতে", roles: ["*"] },
    { id: "yard-A", kind: "stand", x: 1010, y: 968, face: 1, why: "উঠানের পানিতে নৌকার দিকে চেয়ে", roles: ["*"] },
    { id: "yard-B", kind: "stand", x: 1150, y: 975, face: -1, why: "উঠানের পানিতে", roles: ["*"] },
    { id: "bow", kind: "stand", x: 1840, y: DECK + 2, face: -1, why: "নৌকার গলুইয়ে বৈঠা হাতে", roles: ["*"], floats: true },
    { id: "stern", kind: "stand", x: 1160, y: DECK + 2, face: 1, why: "নৌকার পেছনে", roles: ["*"], floats: true },
    seat("b1", 1250, DECK - 6, 1),
    seat("b2", 1345, DECK + 6, -1),
    seat("b3", 1440, DECK - 6, -1),
    seat("b4", 1535, DECK + 6, -1),
    seat("b5", 1630, DECK - 6, 1),
    seat("b6", 1725, DECK + 6, -1),
    seat("b7", 1230, DECK - 82, 1),
    seat("b8", 1335, DECK - 82, 1),
    seat("b9", 1440, DECK - 82, 1),
    seat("b10", 1545, DECK - 82, 1),
    seat("b11", 1650, DECK - 82, 1),
  ];
};

const floodBack = (storm: boolean): SceneDef["Back"] =>
  ({ ctx }) => {
    const f = ctx.f;
    const fl = ctx.flash;
    const P = storm
      ? { s0: "#121830", s1: "#2b3558", s2: "#4a5578", water0: "#3d4f68", water1: "#222e44", far: "#27364a", house: "#8a7660", roof: "#4f5c6c", mud: "#6e5a46" }
      : { s0: "#18233c", s1: "#384763", s2: "#8c7d82", water0: "#51667b", water1: "#253a50", far: "#374958", house: "#978a7c", roof: "#667485", mud: "#716c68" };
    return (
      <g>
        <defs>
          <linearGradient id={`fy-sky${storm ? "s" : "d"}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={P.s0} />
            <stop offset="0.55" stopColor={P.s1} />
            <stop offset="1" stopColor={P.s2} />
          </linearGradient>
          <linearGradient id={`fy-w${storm ? "s" : "d"}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={P.water0} />
            <stop offset="1" stopColor={P.water1} />
          </linearGradient>
          <radialGradient id="fy-dawn">
            <stop offset="0" stopColor="#fff1c0" stopOpacity={0.85} />
            <stop offset="1" stopColor="#fff1c0" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect x={-400} y={-300} width={2720} height={900} fill={`url(#fy-sky${storm ? "s" : "d"})`} />
        {!storm && <circle cx={1650} cy={580} r={240} fill="url(#fy-dawn)" opacity={0.22} />}

        {storm ? (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <Cloud key={i} x={100 + i * 480} y={90 + (i % 2) * 90} s={2.2} f={f} speed={0.35} color="#2c3350" />
            ))}
            <rect x={-400} y={-300} width={2720} height={900} fill="#dfe8ff" opacity={fl * 0.5} />
          </g>
        ) : (
          <g>
            <Cloud x={300} y={170} f={f} s={1.5} speed={0.05} color="#e6d4c4" />
            <Cloud x={1250} y={110} f={f} s={1.2} speed={0.04} color="#efd9c0" />
            <Birds f={f * 0.6} y={300} n={4} speed={1.2} color="#3a2f40" />
          </g>
        )}
        {/* flooded horizon: water to the skyline, rooftops + crowns poking out */}
        <rect x={-400} y={500} width={2720} height={600} fill={`url(#fy-w${storm ? "s" : "d"})`} />
        <FarVillage y={530} f={f} tint={P.far} roof={P.roof} n={15} step={185} seed="fy1" />
        <rect x={-400} y={528} width={2720} height={10} fill="#ffffff" opacity={storm ? 0.1 : 0.28} />
        <Flow f={f} y0={540} y1={780} n={40} speed={0.5} opacity={storm ? 0.22 : 0.32} seed="fyw" />
        {/* mango tree (back right) + banana clump behind the house */}
        <Tree x={1380} y={640} s={1.25} f={f} ph={1} color={storm ? "#2c4a3c" : "#4f8a4a"} />
        <BananaPlant x={880} y={690} s={1.15} f={f} ph={0.4} />
        <BananaPlant x={960} y={700} s={0.95} f={f} ph={1.7} />
        {/* the house: mud walls, tin roof, veranda */}
        <g>
          <rect x={-120} y={380} width={880} height={430} fill={P.house} stroke={INK} strokeWidth={SW} />
          <g stroke={INK} strokeOpacity={0.12} strokeWidth={3}>
            {Array.from({ length: 18 }).map((_, i) => (
              <line key={i} x1={-100 + i * 50} x2={-100 + i * 50} y1={400} y2={790} />
            ))}
          </g>
          <rect x={-120} y={700} width={880} height={110} fill={shade(P.house, -20)} opacity={0.7} />
          <path d="M -170,392 L -20,230 L 650,230 L 810,392 Z" fill={P.roof} stroke={INK} strokeWidth={SW} />
          <g stroke={INK} strokeOpacity={0.35} strokeWidth={3.5}>
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={i} x1={-150 + i * 50} y1={390} x2={-10 + i * 48} y2={234} />
            ))}
          </g>
          <path d="M -170,392 L 810,392 L 810,416 L -170,416 Z" fill={shade(P.roof, -26)} stroke={INK} strokeWidth={SW} />
          {/* wooden door + window */}
          <rect x={500} y={470} width={130} height={340} fill="#6b4a2e" stroke={INK} strokeWidth={SW} />
          <rect x={516} y={486} width={42} height={300} fill="#5a3d27" stroke={INK} strokeWidth={3} />
          <rect x={570} y={486} width={42} height={300} fill="#5a3d27" stroke={INK} strokeWidth={3} />
          <circle cx={560} cy={640} r={6} fill="#e3a83b" stroke={INK} strokeWidth={2.5} />
          <rect x={150} y={500} width={150} height={130} fill={storm ? "#ffcf7a" : "#34415a"} stroke={INK} strokeWidth={SW} />
          {storm && <rect x={150} y={500} width={150} height={130} fill="#ffe3a0" opacity={0.35 + Math.sin(f / 5) * 0.05} />}
          <g stroke={INK} strokeWidth={4}>
            <line x1={225} y1={500} x2={225} y2={630} />
            <line x1={150} y1={565} x2={300} y2={565} />
          </g>
          {/* veranda posts + beam */}
          <rect x={-120} y={410} width={940} height={26} fill="#7a5a3c" stroke={INK} strokeWidth={SW} />
          {[40, 760].map((px) => (
            <rect key={px} x={px - 14} y={430} width={28} height={380} fill="#8a6644" stroke={INK} strokeWidth={SW} />
          ))}
          <Cloth x={330} y={440} f={f} color="#c4583a" ph={0.5} />
          <Cloth x={430} y={440} f={f} color="#e8e2d2" ph={2} h={86} />
          {/* raised plinth: a wide dry veranda floor, a plastered front face, steps down to the water */}
          <rect x={-140} y={806} width={1010} height={84} fill={shade(P.mud, 30)} stroke={INK} strokeWidth={SW} />
          <g stroke={INK} strokeOpacity={0.16} strokeWidth={3}>
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={i} d={`M ${-100 + i * 80},${842 + (i % 3) * 18} q 26,-9 52,0`} fill="none" />
            ))}
          </g>
          <rect x={-140} y={888} width={1010} height={50} fill={P.mud} stroke={INK} strokeWidth={SW} />
          <g stroke={INK} strokeOpacity={0.22} strokeWidth={3}>
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={i} d={`M ${-100 + i * 80},${910 + (i % 2) * 14} q 24,-8 48,0`} fill="none" />
            ))}
          </g>
          {[0, 1].map((i) => (
            <rect key={i} x={770 + i * 34} y={888 + i * 26} width={140 - i * 34} height={30} fill={shade(P.mud, 14 - i * 14)} stroke={INK} strokeWidth={4.5} />
          ))}
        </g>
        {/* bamboo posts out in the yard, one tied with the boat rope */}
        <g>
          <rect x={1085} y={720} width={20} height={230} rx={6} fill="#a8905a" stroke={INK} strokeWidth={4.5} />
          <rect x={1230} y={740} width={18} height={200} rx={6} fill="#9c8450" stroke={INK} strokeWidth={4.5} />
        </g>
        {/* scene reflection / lightning wash over water */}
        <rect x={-400} y={540} width={2720} height={560} fill="#dfe8ff" opacity={fl * 0.22} />
      </g>
    );
  };

const floodLayers = (storm: boolean): SceneDef["layers"] =>
  (ctx) => {
    const f = ctx.f;
    const dy = bob(f);
    const tilt = Math.sin(f / 30) * (storm ? 1.6 : 1);
    const out: Layer[] = [
      { key: "boat-back", y: DECK + dy - 24, node: <g transform={`translate(${ctx.boatDrift ?? 0},0)`}><CargoBoat cx={BOAT_CX} deck={DECK + dy} len={BOAT_LEN} f={f} tilt={tilt} lantern={storm} /></g> },
      { key: "boat-front", y: DECK + dy + 28, node: <g transform={`translate(${ctx.boatDrift ?? 0},0)`}><CargoBoat cx={BOAT_CX} deck={DECK + dy} len={BOAT_LEN} f={f} tilt={tilt} front /></g> },
      {
        key: "rope",
        y: DECK + dy + 30,
        node: (ctx.boatDrift ?? 0) < 1 ? <path d={`M ${BOAT_CX - BOAT_LEN / 2 - 6},${DECK + dy - 50} Q 1180,${DECK + 60} 1096,${790}`} fill="none" stroke="#e8d9b8" strokeWidth={5} /> : null,
      },
      {
        key: "water-front",
        y: 986,
        node: (
          <g>
            <WaterSheet f={f} y={912} id={`fy-wf${storm ? "s" : "d"}`} opacity={storm ? 0.7 : 0.58} c1={storm ? "#4e6482" : "#a9c0c8"} c2={storm ? "#1c2740" : "#5d7a90"} amp={4} x0={-400} x1={2320} bottom={1300} />
            <Flow f={f} y0={925} y1={1060} n={36} speed={storm ? 1.6 : 0.8} opacity={0.4} seed="fyn" w={70} />
            <Debris f={f} y0={930} y1={1040} n={9} speed={storm ? 1.4 : 0.6} seed="fyd" />
          </g>
        ),
      },
    ];
    // tipped stool floating near the steps
    out.push({
      key: "stool",
      y: 990,
      node: (
        <g transform={`translate(${1290 + Math.sin(f / 40) * 14},${1004 + Math.sin(f / 17) * 2}) rotate(${-78 + Math.sin(f / 30) * 6})`}>
          <rect x={-30} y={-32} width={60} height={12} rx={5} fill="#a4713f" stroke={INK} strokeWidth={4} />
          <rect x={-22} y={-20} width={8} height={32} fill="#7a4d2e" stroke={INK} strokeWidth={3} />
          <rect x={14} y={-20} width={8} height={32} fill="#7a4d2e" stroke={INK} strokeWidth={3} />
        </g>
      ),
    });
    return out;
  };

const floodFront = (storm: boolean): SceneDef["Front"] =>
  ({ ctx }) => (
    <g>
      {storm && <RainSheet f={ctx.f} n={190} opacity={0.5} seed="fyr" />}
      {storm && <rect x={0} y={0} width={1920} height={1080} fill="#e9f0ff" opacity={ctx.flash * 0.35} />}
      {!storm && <rect x={-400} y={-300} width={2720} height={1600} fill="#142443" opacity={0.30} />}
      <g opacity={0.9}>
        <Grass x0={-40} x1={260} y={1060} n={9} f={ctx.f} seed="fyg" color={storm ? "#3c5a40" : "#5d8a4a"} hh={50} />
      </g>
    </g>
  );

const mkFlood = (storm: boolean): SceneDef => ({
  id: (storm ? "storm-night" : "flood-dawn") as SceneDef["id"],
  name: storm ? "ঝড়ের রাতের উঠান" : "বন্যার ভোরের উঠান",
  en: storm ? "Stormy family courtyard" : "Flooded courtyard at dawn",
  blurb: "টিনের ঘর, উঁচু ভিটা, বাঁশের খুঁটি, ভাসমান খড়, মোটা মালবাহী নৌকা",
  time: storm ? "ঝড়ের রাত" : "ভোর",
  floor: { y0: 800, y1: 1020, s0: 0.9, s1: 1.05 },
  bounds: { x0: 0, x1: 1920 },
  spots: yardSpots(),
  blocked: [
    { x: -120, y: 380, w: 960, h: 420 },
    { x: -140, y: 892, w: 900, h: 50 },
    { x: 1080, y: 800, w: 20, h: 40 },
  ],
  points: { door: { x: 560, y: 600 }, sky: { x: 1000, y: 200 }, boat: { x: 1500, y: 800 }, water: { x: 1300, y: 900 }, west: { x: 1900, y: 620 }, house: { x: 400, y: 600 } },
  entrances: { right: { x: 2040, y: 970 }, left: { x: -120, y: 960 }, door: { x: 560, y: 836 } },
  Back: floodBack(storm),
  layers: floodLayers(storm),
  Front: floodFront(storm),
  floatAt: bob,
  grade: storm ? { warm: "rgba(70,100,200,0.16)", dark: 0.5 } : { warm: "rgba(255,226,170,0.10)", dark: 0.28 },
});

export const floodDawn = mkFlood(false);
export const stormNight = mkFlood(true);

// ───────────────────────── BG_08 / 09 / 06 : the rescue route (boat stays centred, world scrolls past) ─────────────────────────
const R_DECK = 902;
const R_CX = 1130;
const R_LEN = 1020;

const routeSpots = (school: boolean): Spot[] => {
  const seat = (id: string, x: number, y: number, face: -1 | 1): Spot => ({ id, kind: "sit", x, y, seatH: 54, face, why: "নৌকায় বসেছে", roles: ["*"], floats: true });
  const spots: Spot[] = [
    { id: "bow", kind: "stand", x: 1560, y: R_DECK + 2, face: 1, why: "গলুইয়ে বৈঠা নিয়ে", roles: ["*"], floats: true },
    { id: "stern", kind: "stand", x: 700, y: R_DECK + 2, face: 1, why: "পেছনে বৈঠা সামলাচ্ছে", roles: ["*"], floats: true },
    { id: "bow-2", kind: "stand", x: 1450, y: R_DECK + 4, face: 1, why: "গলুইয়ের কাছে দাঁড়িয়ে", roles: ["*"], floats: true },
    { id: "mid-stand", kind: "stand", x: 1120, y: R_DECK + 10, face: 1, why: "নৌকার মাঝখানে দাঁড়িয়ে", roles: ["*"], floats: true },
  ];
  for (let k = 0; k < 7; k++) spots.push(seat(`m${k + 1}`, 790 + k * 96, R_DECK - 65, k % 2 ? -1 : 1));
  for (let k = 0; k < 5; k++) spots.push(seat(`n${k + 1}`, 842 + k * 104, R_DECK + 14, k % 2 ? 1 : -1));
  if (school) {
    for (let k = 0; k < 11; k++) spots.push({ id: `roof-${k + 1}`, kind: "stand", x: (k < 6 ? -40 : 30) + (k < 6 ? k : k - 6) * 130, y: k < 6 ? 810 : 895, face: 1, why: "স্কুলের ছাদে আটকে আছে", roles: ["*"] });
    spots.push({ id: "roof-point", kind: "stand", x: 670, y: 890, face: 1, why: "ছাদের কিনারায় পথ দেখাচ্ছে", roles: ["*"] });
    spots.push({ id: "roof-edge", kind: "stand", x: 600, y: 846, face: 1, why: "ছাদের কিনারায়", roles: ["*"] });
  }
  return spots;
};

type RMode = "route" | "canal" | "school" | "return";

const routeBack = (mode: RMode): SceneDef["Back"] =>
  ({ ctx }) => {
    const f = ctx.f;
    const fl = ctx.flash;
    const night = mode !== "return";
    const speed = mode === "route" ? 5.5 : mode === "canal" ? 2.0 : mode === "school" ? 0.25 : 2.6;
    const sc = (ctx.routeFrame ?? f) * speed;
    const wrap = (v: number, span: number) => ((v % span) + span) % span;
    const sky = night ? (mode === "canal" ? ["#0f1830", "#1f3350", "#3b5470"] : ["#0e1429", "#232d4e", "#3c4a6c"]) : ["#17243d", "#37455c", "#756d78"];
    const water = night ? (mode === "canal" ? ["#2f4e5e", "#15262f"] : ["#34475e", "#16202f"]) : ["#53677c", "#263a51"];
    return (
      <g>
        <defs>
          <linearGradient id={`rt-sky-${mode}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={sky[0]} />
            <stop offset="0.6" stopColor={sky[1]} />
            <stop offset="1" stopColor={sky[2]} />
          </linearGradient>
          <linearGradient id={`rt-w-${mode}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={water[0]} />
            <stop offset="1" stopColor={water[1]} />
          </linearGradient>
        </defs>
        <rect x={-400} y={-300} width={2720} height={900} fill={`url(#rt-sky-${mode})`} />
        {night && mode !== "school" && <circle cx={1500} cy={170} r={54} fill="#dfe6f2" opacity={0.35} />}
        {night && (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <Cloud key={i} x={80 + i * 520} y={70 + (i % 3) * 80} s={2.4} f={f} speed={0.3} color={mode === "canal" ? "#23314c" : "#1d2542"} />
            ))}
          </g>
        )}
        {!night && <circle cx={1580} cy={610} r={240} fill="#c9a1a1" opacity={0.09} />}
        <rect x={-400} y={470} width={2720} height={640} fill={`url(#rt-w-${mode})`} />
        {/* far flooded village, slowly scrolling */}
        <g transform={`translate(${-wrap(sc * 0.12, 190 * 15)},0)`}>
          <FarVillage y={505} f={f} tint={night ? "#1d2c3a" : "#6b7a7e"} roof={night ? "#2a3646" : "#7d8794"} n={30} step={190} seed="rv1" />
        </g>
        {mode === "canal" ? (
          <g>
            {/* bamboo groves both sides: the canal is a clear corridor of calmer water */}
            <g transform={`translate(${-wrap(sc * 0.5, 1500)},0)`}>
              {Array.from({ length: 6 }).map((_, i) => (
                <Bamboo key={i} x={i * 500 + 100} y={640 + (i % 2) * 14} h={520} f={f} ph={i} n={6} dark />
              ))}
            </g>
            <g transform={`translate(${-wrap(sc * 0.5, 1500) + 1500},0)`}>
              {Array.from({ length: 6 }).map((_, i) => (
                <Bamboo key={i} x={i * 500 + 100} y={640 + (i % 2) * 14} h={520} f={f} ph={i} n={6} dark />
              ))}
            </g>
            <rect x={-400} y={640} width={2720} height={150} fill="#0f2a2a" opacity={0.25} />
          </g>
        ) : (
          <g>
            <g transform={`translate(${-wrap(sc * 0.35, 1900)},0)`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <g key={i}>
                  <Tree x={i * 560 + 120} y={650} s={0.95} f={f} ph={i} color={night ? "#1f3a33" : "#4f7a54"} />
                </g>
              ))}
            </g>
            <g transform={`translate(${-wrap(sc * 0.35, 1900) + 1900},0)`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <g key={i}>
                  <Tree x={i * 560 + 120} y={650} s={0.95} f={f} ph={i} color={night ? "#1f3a33" : "#4f7a54"} />
                </g>
              ))}
            </g>
          </g>
        )}
        <rect x={-400} y={620} width={2720} height={6} fill="#ffffff" opacity={night ? 0.06 : 0.3} />
        {mode === "school" && <SchoolBuilding f={f} />}
        {night && <rect x={-400} y={-300} width={2720} height={1400} fill="#e5edff" opacity={fl * 0.28} />}
        <Flow f={f} y0={640} y1={880} n={60} speed={speed * 1.4 + 0.2} opacity={night ? 0.22 : 0.35} seed="rvf" />
        <Debris f={f} y0={700} y1={860} n={mode === "canal" ? 4 : 8} speed={speed * 1.3 + 0.2} seed="rvd" />
        {mode === "route" && (
          <g>
            {/* the submerged bamboo post (leans out of the water, sharp tip) appears when the story needs it via light only; keep a distant leaning pole for geography */}
            <rect x={1710} y={700} width={14} height={120} rx={4} fill="#9c8450" stroke={INK} strokeWidth={4} transform="rotate(8 1717 820)" />
          </g>
        )}
      </g>
    );
  };

const SchoolBuilding: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* two-storey flood-resilient primary school: ground floor submerged, upper level open */}
    <rect x={-300} y={470} width={1000} height={420} fill="#cfc2a0" stroke={INK} strokeWidth={SW} />
    <rect x={-320} y={440} width={1040} height={44} fill="#9d8a6a" stroke={INK} strokeWidth={SW} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-240 + i * 230} y={560} width={110} height={150} fill="#2b3552" stroke={INK} strokeWidth={SW} />
    ))}
    <g stroke={INK} strokeWidth={4}>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <line x1={-185 + i * 230} y1={560} x2={-185 + i * 230} y2={710} />
          <line x1={-240 + i * 230} y1={635} x2={-130 + i * 230} y2={635} />
        </g>
      ))}
    </g>
    <rect x={-60} y={360} width={420} height={90} fill="#2f7f7a" stroke={INK} strokeWidth={SW} />
    <path d="M -80,364 L 380,364 L 340,320 L -40,320 Z" fill="#9aa8b5" stroke={INK} strokeWidth={SW} />
    <Sign x={150} y={405} w={360} h={56} text="প্রাথমিক বিদ্যালয়" bg="#fffaf0" fg="#2b1d33" size={34} />
    {/* roof slab (people stand here) */}
    <rect x={-320} y={786} width={1000} height={30} fill="#b9ad96" stroke={INK} strokeWidth={SW} />
    <rect x={-320} y={816} width={1000} height={90} fill="#9d9078" stroke={INK} strokeWidth={SW} />
    <g stroke={INK} strokeOpacity={0.25} strokeWidth={3}>
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1={-290 + i * 72} x2={-290 + i * 72} y1={820} y2={904} />
      ))}
    </g>
    <rect x={560} y={760} width={120} height={28} fill="#c9bda6" stroke={INK} strokeWidth={4} />
    {/* torch beam from the roof */}
    <g opacity={0.22 + Math.sin(f / 6) * 0.03}>
      <path d="M 120,760 L 1200,880 L 1200,960 Z" fill="#fff3c2" />
    </g>
  </g>
);

const routeLayers = (mode: RMode): SceneDef["layers"] =>
  (ctx) => {
    const f = ctx.f;
    const dy = bob(f) * (mode === "route" ? 2.2 : 1.2);
    const tilt = Math.sin(f / (mode === "route" ? 19 : 32)) * (mode === "route" ? 1.8 : 0.8);
    const night = mode !== "return";
    return [
      { key: "boat-back", y: R_DECK + dy - 30, node: <g transform={`translate(${ctx.boatDrift ?? 0},0)`}><CargoBoat cx={R_CX} deck={R_DECK + dy} len={R_LEN} f={f} tilt={tilt} lantern={night} /></g> },
      { key: "hazard-post", y: R_DECK + dy + 38, node: ctx.boatHazard ? <g>
        <path d="M 1685,952 L 1663,716 L 1680,700 L 1710,949 Z" fill="#c2a25d" stroke={INK} strokeWidth={6} />
        <path d="M 1671,770 l 20,-3 M 1677,840 l 22,-3" stroke="#79673e" strokeWidth={6} />
        <path d="M 1665,953 q 25,-14 50,0 M 1649,962 q 41,-13 80,2" fill="none" stroke="#e3eff4" strokeWidth={5} opacity={0.9} />
      </g> : null },
      { key: "boat-front", y: R_DECK + dy + 34, node: <g transform={`translate(${ctx.boatDrift ?? 0},0)`}><CargoBoat cx={R_CX} deck={R_DECK + dy} len={R_LEN} f={f} tilt={tilt} front /></g> },
      {
        key: "water-front",
        y: 1010,
        node: (
          <g>
            <WaterSheet f={f} y={944} id={`rt-wf-${mode}`} opacity={0.66} c1={night ? "#44607a" : "#9aa5bd"} c2={night ? "#15213a" : "#4a5c80"} amp={mode === "route" ? 7 : 3.5} />
            <Flow f={f} y0={954} y1={1070} n={40} speed={mode === "route" ? 9 : mode === "school" ? 0.6 : 4} opacity={0.4} w={80} seed="rtn" />
          </g>
        ),
      },
    ];
  };

const routeFront = (mode: RMode): SceneDef["Front"] =>
  ({ ctx }) => (
    <g>
      {(mode === "route" || mode === "school") && <RainSheet f={ctx.f} n={mode === "route" ? 210 : 140} opacity={mode === "route" ? 0.5 : 0.38} seed="rrn" />}
      {mode === "canal" && <RainSheet f={ctx.f} n={60} opacity={0.2} seed="rrc" speed={26} />}
      {mode !== "return" && <rect x={0} y={0} width={1920} height={1080} fill="#e9f0ff" opacity={ctx.flash * 0.3} />}
    </g>
  );

const mkRoute = (mode: RMode, id: string, name: string, en: string): SceneDef => ({
  id: id as SceneDef["id"],
  name,
  en,
  blurb: "বন্যার পানিতে ভাসমান নৌকা, ডুবে যাওয়া গ্রাম",
  time: mode === "return" ? "ভোরের আগে" : "রাত",
  floor: { y0: 800, y1: 1020, s0: 0.9, s1: 1.05 },
  bounds: { x0: 0, x1: 1920 },
  spots: routeSpots(mode === "school"),
  blocked: mode === "school" ? [{ x: -320, y: 340, w: 1000, h: 440 }] : [],
  points: { sky: { x: 900, y: 200 }, school: { x: 200, y: 700 }, left: { x: 150, y: 760 }, ahead: { x: 1800, y: 700 }, boat: { x: 1130, y: 840 }, water: { x: 1130, y: 980 }, canal: { x: 300, y: 700 } },
  entrances: { right: { x: 2040, y: 900 }, left: { x: -120, y: 900 } },
  Back: routeBack(mode),
  layers: routeLayers(mode),
  Front: routeFront(mode),
  floatAt: (f: number) => bob(f) * (mode === "route" ? 2.2 : 1.2),
  grade: mode === "return" ? { warm: "rgba(255,190,140,0.12)", dark: 0.3 } : { warm: "rgba(70,100,190,0.16)", dark: 0.5 },
});

export const nightRoute = mkRoute("route", "night-route", "বন্যার রাতের পথ", "Flooded route at night");
export const nightCanal = mkRoute("canal", "night-canal", "পুরান খাল", "The old canal");
export const schoolRoof = mkRoute("school", "school-roof", "প্রাথমিক বিদ্যালয়", "Primary school flood shelter");
export const dawnReturn = mkRoute("return", "dawn-return", "ফেরার পথ", "Return before dawn");

void frand;
