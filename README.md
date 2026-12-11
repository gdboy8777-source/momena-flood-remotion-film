# মোমেনা — Remotion 2D film (code-based SVG animation)

*"যে বিধবাকে ধানচোর বলছিলাম, বন্যার রাইতে তার দেখানো পথেই বাঁচল এগারোজন মানুষ"* — 21 min 16 s, 1920×1080, 30 fps.

- **Final video:** see the *final-render* release (`Momena_Flood_Final.mp4`) and the `final-video` artifact of the *Render film* workflow.
- **Engine / style:** the user's FIXED STYLE engine (`src/engine`), extended with new scenes (`src/film/scenesA.tsx`, `scenesB.tsx`, `world.tsx`), locked characters (`src/film/characters.ts`) and a shot-by-shot script bound to the narration (`src/film/script.ts`, timings in `src/film/data/paras.json`, derived from `narration/narration.wav`).
- **Audio:** narration (primary timing), procedurally synthesised quiet ambience/SFX (`scripts/mix-audio.mjs`), BGM looped at 0.0167 volume (6× quieter than the first cut).
- **Rendering:** only on GitHub Actions — `.github/workflows/render.yml` (26 parallel chunks → concat → audio mix → verify → release) and `stills.yml` (review stills). Nothing secret is stored in the repo.
- Storyboard: `narration/storyboard.md`; QA: `npx tsx scripts/qa-film.tsx check`.

## v2 — sync & lip-sync pass
- `scripts/analyze-audio.py` → `src/film/data/voice.json`: real per-frame loudness of `narration.wav` + every audible pause.
- `src/film/sync.ts`: every sentence / quote is placed on the **real** breaths of the narrator (pause-snapping), not guessed from character counts.
- Lip-sync: character mouths follow the loudness of the narration frame-by-frame (open/close with every syllable, closed during pauses, vowel shapes advance with voiced time).
- Engine: walks speed up when they would otherwise arrive after the next spoken line; side-business can no longer delay narration. Camera director fills every narration gap with push-ins / pull-outs / pans and cuts to a character when the narration names them. Every previously-static narration beat now gets motivated acting (feelings from the words, glances, reactions).
