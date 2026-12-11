import { writeFileSync } from "fs";
import { buildFilm } from "../src/film/script";
const { clips, frames } = buildFilm();
writeFileSync("film-manifest.json", JSON.stringify({ frames, fps: 30, clips: clips.map((c) => ({ id: c.def.id, start: c.start / 30, dur: c.frames / 30, amb: c.def.amb, sfx: c.def.sfx ?? [], scene: c.def.scene })) }, null, 1));
console.log("clips", clips.length, "frames", frames);
