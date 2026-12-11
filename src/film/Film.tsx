import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { EpisodeView } from "../engine/Episode";
import { compile } from "../engine/timeline";
import type { Timeline } from "../engine/timeline";
import { FONT } from "../engine/fonts";
import { buildFilm, type FilmClip } from "./script";

export const FILM = buildFilm();
export const FILM_FRAMES = FILM.frames;

const cache = new Map<string, Timeline>();
const tlOf = (c: FilmClip) => {
  let t = cache.get(c.key);
  if (!t) {
    t = compile(c.key, 1, { audio: c.audio });
    cache.set(c.key, t);
  }
  return t;
};

const Title: React.FC<{ text: string }> = ({ text }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [14, 34, 100, 124], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", background: `rgba(18,13,28,${0.38 * o})` }}>
      <div style={{ opacity: o, transform: `scale(${0.96 + 0.04 * o})`, fontFamily: FONT, fontWeight: 700, fontSize: 116, color: "#fbf3e4", textShadow: "0 6px 0 #2b1d33, 0 0 30px rgba(0,0,0,.5)", letterSpacing: 2 }}>{text}</div>
    </AbsoluteFill>
  );
};

const ClipView: React.FC<{ c: FilmClip }> = ({ c }) => {
  const tl = tlOf(c);
  const hand = c.def.scene === "night-route" || c.def.scene === "storm-night" ? 0.55 : c.def.scene.startsWith("school") ? 0.35 : 0.22;
  return (
    <AbsoluteFill>
      <EpisodeView tl={tl} handheld={hand} bubbles boil grain debug={false} fade={c.def.fade ?? [10, 16]} clipFrames={c.frames} />
      {c.def.title && <Title text={c.def.title} />}
    </AbsoluteFill>
  );
};

export const Film: React.FC = () => (
  <AbsoluteFill style={{ background: "#120d1c" }}>
    {FILM.clips.map((c) => (
      <Sequence key={c.key} from={c.start} durationInFrames={c.frames}>
        <ClipView c={c} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
