// Review stills: 3 frames per clip, rendered remotely (GitHub Actions) for the director's audit.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, ensureBrowser } from "@remotion/renderer";
import { readFileSync, mkdirSync } from "fs";
import path from "path";

const M = JSON.parse(readFileSync("film-manifest.json", "utf8"));
await ensureBrowser();
const serveUrl = await bundle({ entryPoint: path.resolve("src/film/remotion-entry.ts") });
const comp = await selectComposition({ serveUrl, id: "Momena" });
mkdirSync("out/stills", { recursive: true });
const only = process.env.ONLY ? process.env.ONLY.split(",") : null;
for (const c of M.clips) {
  if (only && !only.some((o) => c.id.startsWith(o))) continue;
  const f0 = Math.round(c.start * 30), n = Math.round(c.dur * 30);
  for (const [k, u] of [[1, 0.12], [2, 0.45], [3, 0.8]]) {
    const frame = Math.min(comp.durationInFrames - 1, f0 + Math.round(n * u));
    await renderStill({ composition: comp, serveUrl, frame, scale: 0.6, imageFormat: "jpeg", jpegQuality: 80, output: `out/stills/${c.id}-${k}.jpg` });
  }
  console.log("stills", c.id);
}
