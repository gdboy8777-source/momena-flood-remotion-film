import React from "react";
import { INK } from "../engine/furniture";
import { frand, shade } from "../engine/math";

// Shared, code-drawn set pieces for the "Momena" film. Same visual language as the reference engine:
// thick plum outlines, flat colour blocks, one soft shade shape, graphic highlights.

export const SW = 5;

/** a wavy horizontal band (water surface / paddy top edge) */
export const wavyTop = (x0: number, x1: number, y: number, amp: number, f: number, len = 140, ph = 0, speed = 0.05) => {
  let d = `M ${x0},${y + Math.sin(x0 / len + f * speed + ph) * amp}`;
  for (let x = x0; x <= x1; x += 40) d += ` L ${x},${y + Math.sin(x / len + f * speed + ph) * amp}`;
  return d;
};

/** water sheet: translucent so legs / hulls look submerged when it is sorted in front of them */
export const WaterSheet: React.FC<{ f: number; y: number; opacity?: number; c1?: string; c2?: string; amp?: number; id: string; x0?: number; x1?: number; bottom?: number }> = ({
  f,
  y,
  opacity = 0.62,
  c1 = "#8fa6b4",
  c2 = "#4d6a80",
  amp = 4,
  id,
  x0 = -400,
  x1 = 2320,
  bottom = 1300,
}) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c1} />
        <stop offset="1" stopColor={c2} />
      </linearGradient>
    </defs>
    <path d={`${wavyTop(x0, x1, y, amp, f, 120, 0, 0.07)} L ${x1},${bottom} L ${x0},${bottom} Z`} fill={`url(#${id})`} opacity={opacity} />
    <path d={wavyTop(x0, x1, y, amp, f, 120, 0, 0.07)} fill="none" stroke="#f4fbff" strokeOpacity={0.75} strokeWidth={3.5} strokeLinecap="round" />
  </g>
);

/** ripple dashes drifting with the current (dir = +1 left→right) */
export const Flow: React.FC<{ f: number; y0: number; y1: number; n: number; speed: number; color?: string; opacity?: number; seed?: string; w?: number; x0?: number; x1?: number }> = ({
  f,
  y0,
  y1,
  n,
  speed,
  color = "#ffffff",
  opacity = 0.35,
  seed = "fl",
  w = 46,
  x0 = -300,
  x1 = 2300,
}) => (
  <g stroke={color} strokeOpacity={opacity} strokeWidth={3} fill="none" strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => {
      const span = x1 - x0;
      const wx = ((frand(seed, i) * span + f * speed * (0.6 + (i % 4) * 0.2)) % span) + x0;
      const t = frand(seed + "y", i);
      const wy = y0 + t * (y1 - y0);
      const k = 0.5 + t * 0.9;
      return <path key={i} d={`M ${wx},${wy} q ${w * 0.25 * k},${-7 * k} ${w * 0.5 * k},0 t ${w * 0.5 * k},0`} />;
    })}
  </g>
);

/** floating straw, water-hyacinth clumps and a few leaves, drifting */
export const Debris: React.FC<{ f: number; y0: number; y1: number; n: number; speed: number; seed?: string }> = ({ f, y0, y1, n, speed, seed = "db" }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const span = 2700;
      const x = ((frand(seed, i) * span + f * speed * (0.7 + (i % 3) * 0.25)) % span) - 300;
      const t = frand(seed + "y", i);
      const y = y0 + t * (y1 - y0) + Math.sin(f / 18 + i) * 3;
      const s = 0.6 + t * 0.7;
      const kind = i % 3;
      return (
        <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
          {kind === 0 && (
            <g>
              <ellipse cx={0} cy={0} rx={38} ry={10} fill="#6f8f4a" stroke={INK} strokeWidth={3} />
              <path d="M -14,-4 q 4,-22 12,-6 M 6,-3 q 8,-20 14,-2" fill="#8fb25a" stroke={INK} strokeWidth={2.5} />
              <circle cx={10} cy={-18} r={5} fill="#b9a2e8" stroke={INK} strokeWidth={2} />
            </g>
          )}
          {kind === 1 && (
            <g stroke="#b79a52" strokeWidth={4} strokeLinecap="round">
              <line x1={-34} y1={0} x2={30} y2={-4} />
              <line x1={-26} y1={5} x2={36} y2={3} />
              <line x1={-20} y1={-5} x2={22} y2={-9} />
            </g>
          )}
          {kind === 2 && <path d="M -22,0 Q 0,-14 24,-2 Q 0,8 -22,0 Z" fill="#9c7a3c" stroke={INK} strokeWidth={3} />}
        </g>
      );
    })}
  </g>
);

export const Hut: React.FC<{ x: number; y: number; w: number; h: number; wall?: string; roof?: string; f?: number; door?: boolean; smoke?: boolean }> = ({
  x,
  y,
  w,
  h,
  wall = "#c9ad86",
  roof = "#8e9aa6",
  f = 0,
  door = true,
  smoke = false,
}) => (
  <g>
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill={wall} stroke={INK} strokeWidth={SW} />
    <rect x={x - w / 2} y={y - 16} width={w} height={16} fill={shade(wall, -22)} />
    <g stroke={INK} strokeOpacity={0.14} strokeWidth={3}>
      {Array.from({ length: Math.floor(w / 46) }).map((_, i) => (
        <line key={i} x1={x - w / 2 + 30 + i * 46} x2={x - w / 2 + 30 + i * 46} y1={y - h + 10} y2={y - 20} />
      ))}
    </g>
    {door && <rect x={x - 22} y={y - h * 0.62} width={44} height={h * 0.62} fill="#5b4332" stroke={INK} strokeWidth={4} />}
    <path d={`M ${x - w / 2 - 24},${y - h + 6} L ${x - w * 0.32},${y - h - h * 0.42} L ${x + w * 0.32},${y - h - h * 0.42} L ${x + w / 2 + 24},${y - h + 6} Z`} fill={roof} stroke={INK} strokeWidth={SW} />
    <g stroke={INK} strokeOpacity={0.3} strokeWidth={3}>
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={x - w / 2 - 14 + i * ((w + 28) / 6)} y1={y - h + 2} x2={x - w * 0.3 + i * ((w * 0.6) / 6)} y2={y - h - h * 0.4} />
      ))}
    </g>
    <path d={`M ${x - w * 0.18},${y - h - h * 0.34} l 50,18 l -22,6 Z`} fill="#c06a4a" stroke={INK} strokeWidth={2.5} opacity={0.8} />
    {smoke && (
      <g opacity={0.45} fill="#e8e3df" stroke="none">
        {[0, 1, 2].map((i) => {
          const t = ((f / 60 + i / 3) % 1);
          return <circle key={i} cx={x + w * 0.2 + Math.sin(t * 6 + i) * 12} cy={y - h - h * 0.44 - t * 120} r={12 + t * 26} opacity={1 - t} />;
        })}
      </g>
    )}
  </g>
);

export const Bamboo: React.FC<{ x: number; y: number; h?: number; f: number; ph?: number; n?: number; dark?: boolean; lean?: number }> = ({ x, y, h = 420, f, ph = 0, n = 5, dark = false, lean = 0 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const sw = Math.sin(f / 36 + ph + i * 1.3) * 5;
      const bx = x + (i - n / 2) * 24 + frand("bmb", i + x) * 10;
      const hh = h * (0.72 + frand("bmh", i + x) * 0.4);
      const col = dark ? (i % 2 ? "#2f4a3c" : "#3a5a45") : i % 2 ? "#7f9a55" : "#93aa5f";
      return (
        <g key={i} transform={`translate(${bx},${y}) rotate(${lean + (i - n / 2) * 3 + sw * 0.5})`}>
          <path d={`M -7,0 Q ${sw},${-hh * 0.5} ${sw * 1.6 - 4},${-hh} L ${sw * 1.6 + 4},${-hh} Q ${sw + 3},${-hh * 0.5} 7,0 Z`} fill={col} stroke={INK} strokeWidth={3.5} />
          {Array.from({ length: 7 }).map((_, k) => (
            <line key={k} x1={-6 + sw * ((k + 1) / 8) * 0.3} x2={6 + sw * ((k + 1) / 8) * 0.3} y1={-hh * ((k + 1) / 8)} y2={-hh * ((k + 1) / 8)} stroke={INK} strokeOpacity={0.55} strokeWidth={3} />
          ))}
          {[0.55, 0.78, 0.95].map((k, j) => (
            <g key={j} transform={`translate(${sw * k * 1.4},${-hh * k})`}>
              <path d={`M 0,0 Q ${44 + j * 6},${-12} ${86},${14 + j * 4} Q 40,${8} 0,0 Z`} fill={dark ? "#2d5a45" : "#5d8a4a"} stroke={INK} strokeWidth={2.5} />
              <path d={`M 0,0 Q ${-44 - j * 6},${-12} ${-86},${14 + j * 4} Q -40,${8} 0,0 Z`} fill={dark ? "#37664d" : "#6f9a52"} stroke={INK} strokeWidth={2.5} />
            </g>
          ))}
        </g>
      );
    })}
  </g>
);

/** low-poly flooded-village silhouettes (rooftops + tree crowns) for deep background */
export const FarVillage: React.FC<{ y: number; f: number; tint?: string; roof?: string; n?: number; x0?: number; step?: number; seed?: string }> = ({
  y,
  f,
  tint = "#6d8478",
  roof = "#7e8d99",
  n = 14,
  x0 = -300,
  step = 190,
  seed = "fv",
}) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = x0 + i * step + frand(seed, i) * 60;
      const kind = Math.floor(frand(seed + "k", i) * 3);
      const s = 0.7 + frand(seed + "s", i) * 0.7;
      if (kind === 0)
        return (
          <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
            <circle cx={0} cy={-60} r={62} fill={tint} stroke={INK} strokeWidth={4} />
            <circle cx={-52} cy={-34} r={44} fill={shade(tint, 8)} stroke={INK} strokeWidth={4} />
            <circle cx={50} cy={-30} r={46} fill={shade(tint, -8)} stroke={INK} strokeWidth={4} />
            <circle cx={Math.sin(f / 50 + i) * 2} cy={-70} r={4} fill="none" />
          </g>
        );
      if (kind === 1)
        return (
          <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
            <rect x={-60} y={-52} width={120} height={52} fill="#bfa987" stroke={INK} strokeWidth={4} />
            <path d="M -76,-48 L -44,-92 L 44,-92 L 76,-48 Z" fill={roof} stroke={INK} strokeWidth={4} />
          </g>
        );
      return (
        <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
          <path d="M -8,0 L -6,-110 L 6,-110 L 8,0 Z" fill="#7a5a3c" stroke={INK} strokeWidth={3.5} />
          {[-80, -40, 0, 40, 80].map((a, k) => (
            <path key={k} transform={`translate(0,-110) rotate(${a - 90 + Math.sin(f / 40 + i) * 3})`} d="M 0,0 Q 40,-16 90,-2 Q 40,0 0,6 Z" fill={tint} stroke={INK} strokeWidth={3} />
          ))}
        </g>
      );
    })}
  </g>
);

/** Layered rain with a wind slant – near / far sheets. */
export const RainSheet: React.FC<{ f: number; opacity?: number; n?: number; speed?: number; seed?: string; x0?: number; w?: number; y?: number; h?: number }> = ({
  f,
  opacity = 0.55,
  n = 150,
  speed = 34,
  seed = "rs",
  x0 = -300,
  w = 2500,
  y = -100,
  h = 1300,
}) => (
  <g opacity={opacity} stroke="#d8e6ff" strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => {
      const rx = x0 + frand(seed + "x", i) * w;
      const sp = speed * (0.75 + frand(seed + "s", i) * 0.6);
      const ry = y + ((f * sp + frand(seed + "y", i) * h) % (h + 60)) - 30;
      const len = 26 + frand(seed + "l", i) * 26;
      return <line key={i} x1={rx} y1={ry} x2={rx - len * 0.28} y2={ry + len} strokeWidth={2 + frand(seed + "w", i) * 1.6} />;
    })}
  </g>
);

/** The family's broad flat-bottomed agricultural cargo boat. `deck` = y of the standing surface. */
export const CargoBoat: React.FC<{ cx: number; deck: number; len?: number; f: number; front?: boolean; tilt?: number; lantern?: boolean; flip?: boolean }> = ({
  cx,
  deck,
  len = 1000,
  f,
  front = false,
  tilt = 0,
  lantern = false,
}) => {
  const x0 = cx - len / 2;
  const x1 = cx + len / 2;
  const sheer = (x: number) => {
    const t = (x - cx) / (len / 2);
    return deck - 12 - Math.pow(Math.abs(t), 2.6) * 64;
  };
  const topPath = (off: number) => {
    let d = "";
    for (let i = 0; i <= 20; i++) {
      const x = x0 + (len * i) / 20;
      d += `${i ? " L" : "M"} ${x},${sheer(x) + off}`;
    }
    return d;
  };
  const bottomPath = () => {
    let d = "";
    for (let i = 20; i >= 0; i--) {
      const x = x0 + 40 + ((len - 80) * i) / 20;
      const t = (x - cx) / (len / 2);
      d += ` L ${x},${deck + 40 - Math.pow(Math.abs(t), 4) * 18}`;
    }
    return d;
  };
  return (
    <g transform={`rotate(${tilt},${cx},${deck})`}>
      {!front ? (
        <g>
          {/* far gunwale and the dark interior */}
          <path d={`${topPath(-46)} L ${x1 - 20},${deck - 8} L ${x0 + 20},${deck - 8} Z`} fill="#4a3426" stroke={INK} strokeWidth={SW} />
          <path d={`${topPath(-46)}`} fill="none" stroke="#a97c4c" strokeWidth={9} strokeLinecap="round" />
          {/* deck boards */}
          <path d={`M ${x0 + 40},${deck - 6} L ${x1 - 40},${deck - 6} L ${x1 - 60},${deck + 14} L ${x0 + 60},${deck + 14} Z`} fill="#8b6a46" stroke={INK} strokeWidth={4} />
          <g stroke={INK} strokeOpacity={0.4} strokeWidth={2.5}>
            {Array.from({ length: 14 }).map((_, i) => (
              <line key={i} x1={x0 + 80 + i * ((len - 160) / 13)} y1={deck - 5} x2={x0 + 70 + i * ((len - 140) / 13)} y2={deck + 13} />
            ))}
          </g>
          {/* ribs / cross beams */}
          {[0.18, 0.5, 0.82].map((k) => (
            <rect key={k} x={x0 + len * k - 7} y={deck - 56} width={14} height={50} fill="#7a5a3a" stroke={INK} strokeWidth={3.5} />
          ))}
          {/* bamboo pole + coiled rope */}
          <line x1={x0 + 60} y1={deck - 54} x2={x1 - 70} y2={deck - 52} stroke="#b9a05a" strokeWidth={8} strokeLinecap="round" />
          <line x1={x0 + 60} y1={deck - 54} x2={x1 - 70} y2={deck - 52} stroke={INK} strokeWidth={2} strokeOpacity={0.4} />
          {lantern && (
            <g transform={`translate(${x1 - 120},${deck - 130})`}>
              <line x1={0} y1={0} x2={0} y2={-50} stroke={INK} strokeWidth={4} />
              <rect x={-14} y={0} width={28} height={40} rx={6} fill="#ffd57a" stroke={INK} strokeWidth={4} />
              <circle cx={0} cy={20} r={80} fill="#ffcf6a" opacity={0.12 + Math.sin(f / 4) * 0.02} />
            </g>
          )}
        </g>
      ) : (
        <g>
          {/* hull outside (near side) */}
          <path d={`${topPath(6)} ${bottomPath()} Z`} fill="#6a4a30" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d={`${topPath(6)}`} fill="none" stroke="#b78a52" strokeWidth={11} strokeLinecap="round" />
          <path d={`${topPath(6)}`} fill="none" stroke={INK} strokeWidth={3} strokeOpacity={0.55} transform="translate(0,6)" />
          {/* planks */}
          {[16, 30].map((o, k) => (
            <path key={k} d={topPath(o)} fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={3} />
          ))}
          {/* tarred lower hull */}
          <path d={`${topPath(34)} ${bottomPath()} Z`} fill="#2f2420" opacity={0.62} />
          <g fill="#d8c79a" stroke={INK} strokeWidth={3}>
            {[0.1, 0.34, 0.66, 0.9].map((k) => (
              <circle key={k} cx={x0 + len * k} cy={sheer(x0 + len * k) + 18} r={5} />
            ))}
          </g>
          {/* bow + stern posts */}
          <path d={`M ${x1 - 6},${sheer(x1) - 10} q 26,-8 24,18 q -2,16 -20,14 Z`} fill="#a97c4c" stroke={INK} strokeWidth={4} />
          <path d={`M ${x0 + 6},${sheer(x0) - 10} q -26,-8 -24,18 q 2,16 20,14 Z`} fill="#a97c4c" stroke={INK} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/** a hanging gamchha / cloth on a line (cloth flutter) */
export const Cloth: React.FC<{ x: number; y: number; f: number; color: string; w?: number; h?: number; ph?: number }> = ({ x, y, f, color, w = 52, h = 70, ph = 0 }) => {
  const s = Math.sin(f / 14 + ph) * 6;
  return (
    <path d={`M ${x},${y} L ${x + w},${y} L ${x + w + s},${y + h} Q ${x + w / 2 + s * 1.4},${y + h - 8} ${x + s},${y + h} Z`} fill={color} stroke={INK} strokeWidth={3.5} />
  );
};

export const Grass: React.FC<{ x0: number; x1: number; y: number; n: number; f: number; seed?: string; color?: string; hh?: number }> = ({ x0, x1, y, n, f, seed = "g", color = "#6f8f48", hh = 26 }) => (
  <g stroke={INK} strokeOpacity={0.55} strokeWidth={2.5} fill={color}>
    {Array.from({ length: n }).map((_, i) => {
      const gx = x0 + frand(seed, i) * (x1 - x0);
      const gy = y + frand(seed + "y", i) * 30;
      const s = Math.sin(f / 26 + i) * 3;
      const h = hh * (0.7 + frand(seed + "h", i) * 0.8);
      return <path key={i} d={`M ${gx},${gy} q ${-4 + s},${-h * 0.6} ${-8 + s},${-h} q ${8},${h * 0.4} ${6},${h} q ${4 + s},${-h * 0.7} ${10 + s},${-h * 0.9} q -2,${h * 0.5} ${-2},${h}`} />;
    })}
  </g>
);
