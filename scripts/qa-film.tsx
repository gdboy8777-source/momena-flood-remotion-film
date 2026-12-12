// QA: compile every clip against the real audio cues and report problems; optionally draw single stills (sharp, no video render).
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import { createCanvas, GlobalFonts } from "@napi-rs/canvas";
import { compile } from "../src/engine/timeline";
import { frameOf, actorDepth } from "../src/engine/perform";
import { cameraAt } from "../src/engine/camera";
import { CareOverlay, CharacterView, PropArt } from "../src/engine/CharacterView";
import { layoutBubbles, setMeasurer } from "../src/engine/bubbles";
import { buildFilm } from "../src/film/script";
import { depthScale } from "../src/engine/skeleton";
import { LedgerInsert } from "../src/engine/LedgerInsert";

GlobalFonts.registerFromPath("public/fonts/HindSiliguri-600.ttf", "Hind Siliguri");
GlobalFonts.registerFromPath("public/fonts/HindSiliguri-700.ttf", "Hind Siliguri");
const c2 = createCanvas(8, 8).getContext("2d");
setMeasurer((t, px, w) => ((c2.font = `${w} ${px}px "Hind Siliguri"`), c2.measureText(t).width));

const { clips, frames } = buildFilm();
const [mode, ...rest] = process.argv.slice(2);
if (mode === "check") {
  console.log("film frames", frames, (frames / 30 / 60).toFixed(2), "min");
  for (const c of clips) {
    const tl = compile(c.key, 1, { audio: c.audio });
    const errs = tl.issues.filter((i) => i.level === "error").map((i) => i.msg);
    const warns = tl.issues.filter((i) => i.level === "warn").map((i) => i.msg);
    const drift = Math.max(0, ...tl.sync.map((s) => s.drift));
    // Timeline includes a deliberate 44-frame post-roll; it is not itself a
    // clipped action. Report actual movement/posture and dialogue tails instead.
    const clipped: string[] = [];
    for (const [id, actor] of Object.entries(tl.by)) {
      for (const [kind, records] of [["move", actor.moves], ["post", actor.posts]] as const) {
        for (const record of records) if (record.f1 > c.frames) clipped.push(`${id}.${kind}+${record.f1 - c.frames}`);
      }
    }
    for (const l of tl.lines) if (l.end > c.frames) clipped.push(`dialogue+${l.end - c.frames}`);
    for (const n of tl.narr) if (n.f1 > c.frames) clipped.push(`narration+${n.f1 - c.frames}`);
    console.log(`${c.def.id.padEnd(24)} frames=${String(c.frames).padStart(5)} tl=${String(tl.duration).padStart(5)} clipped=${clipped.length} drift=${drift} err=${errs.length} warn=${warns.length}`);
    if (clipped.length) console.log("   CLIPPED:", clipped.join(", "));
    errs.slice(0, 4).forEach((e) => console.log("   E:", e));
    warns.slice(0, 3).forEach((e) => console.log("   W:", e));
  }
} else {
  // still <clipIndex> <frame...>
  const [ci, ...fr] = rest.map(Number);
  const c = clips[ci];
  const tl = compile(c.key, 1, { audio: c.audio });
  for (const f of fr) {
    const fd = frameOf(tl, f);
    const cam = cameraAt(tl, f);
    const Back = tl.scene.Back;
    const Front = tl.scene.Front;
    const surf = fd.props.map((p) => ({ y: p.at.y + 0.5, n: (<g transform={`translate(${p.at.x},${p.at.y}) scale(${depthScale(tl.scene, p.at.y)})`}><PropArt kind={p.kind} f={f} floorDy={20} /></g>) }));
    const mother = fd.actors.find((a) => a.id === "momena" && a.wipeCloth);
    const child = fd.actors.find((a) => a.id === "sohel");
    const care = mother && child ? [{ y: mother.y + 2, n: <CareOverlay mother={mother} child={child} f={f} /> }] : [];
    const items = [...care, ...tl.scene.layers(fd.ctx).map((l) => ({ y: l.y, n: l.node })), ...surf, ...fd.actors.filter((a) => a.visible).map((a) => ({ y: actorDepth(tl, fd.actors, a), n: <CharacterView a={a} f={f} /> }))].sort((a, b) => a.y - b.y);
    const project = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.cx) * cam.z, y: 540 + (p.y - cam.cy) * cam.z });
    const lay = layoutBubbles(tl, fd, project, cam.z, 30);
    const svg = renderToStaticMarkup(
      <svg xmlns="http://www.w3.org/2000/svg" width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform={`translate(960 540) scale(${cam.z}) translate(${-cam.cx} ${-cam.cy})`}>
          <Back ctx={fd.ctx} />
          {items.map((it, i) => <g key={i}>{it.n}</g>)}
          {Front && <Front ctx={fd.ctx} />}
        </g>
        <LedgerInsert tl={tl} f={f} />
        {lay.placed.map((b) => (
          <g key={b.lineId}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={30} fill="#fffaf0" stroke="#2b1d33" strokeWidth={5} />
            {b.lines.map((l, i) => <text key={i} x={b.x + 29} y={b.y + 80 + i * 55} fontFamily="Hind Siliguri" fontSize={38} fontWeight={600} fill="#2b1d33">{l}</text>)}
          </g>
        ))}
        {fd.narr && <text x={960} y={1030} textAnchor="middle" fontFamily="Hind Siliguri" fontSize={40} fontWeight={600} fill="#fff" stroke="#2b1d33" strokeWidth={6} paintOrder="stroke">{fd.narr.text.slice(0, 60)}</text>}
      </svg>,
    );
    await sharp(Buffer.from(svg)).png().toFile(`scripts/out/${c.def.id}-${f}.png`);
    console.log("wrote", `scripts/out/${c.def.id}-${f}.png`);
  }
}
