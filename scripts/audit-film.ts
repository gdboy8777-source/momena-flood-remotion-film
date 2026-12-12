// Structural audit only: does not render or listen to the movie.
import { buildFilm } from '../src/film/script';
import { compile } from '../src/engine/timeline';

const film = buildFilm();
const time = (frame: number) => {
  const seconds = Math.floor(frame / 30);
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
};
console.log('ID | সময় | দৈর্ঘ্য (সেকেন্ড) | সর্বোচ্চ body-action ছাড়া সময় (সেকেন্ড) | সর্বোচ্চ scheduling drift (ফ্রেম) | planning errors');
console.log('---|---|---:|---:|---:|---:');
for (const clip of film.clips) {
  const tl = compile(clip.key, 1, { audio: clip.audio });
  const active = new Uint8Array(clip.frames);
  for (const actor of Object.values(tl.by)) {
    const tracks = [...actor.moves, ...actor.posts, ...actor.gests, ...actor.reacts, ...actor.uses, ...actor.reaches, ...actor.leans];
    for (const action of tracks) {
      const start = Math.max(0, Math.floor(action.f0));
      const end = Math.min(clip.frames, Math.ceil(action.f1));
      if (Number.isFinite(start) && Number.isFinite(end) && end > start) active.fill(1, start, end);
    }
  }
  let run = 0, longest = 0;
  for (const a of active) { run = a ? 0 : run + 1; longest = Math.max(longest, run); }
  const drift = Math.max(0, ...tl.sync.map(s => s.drift));
  const errors = tl.issues.filter(i => i.level === 'error').length;
  console.log(`${clip.def.id} | ${time(clip.start)}–${time(clip.start + clip.frames)} | ${(clip.frames / 30).toFixed(1)} | ${(longest / 30).toFixed(1)} | ${drift} | ${errors}`);
  for (const s of tl.sync.filter(s => s.drift >= 8)) console.error(`${clip.def.id} ${time(clip.start+s.frame)} +${s.drift}f ${s.what}`);
}
