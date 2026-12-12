# মোমেনা — Remotion 2D film (code-based SVG animation)

*"যে বিধবাকে ধানচোর বলছিলাম, বন্যার রাইতে তার দেখানো পথেই বাঁচল এগারোজন মানুষ"* — 21 min 16 s, 1920×1080, 30 fps.

- **Final video:** download `Momena_Flood_Final.mp4` from the `final-video` artifact of the *Render film* workflow run for the desired branch. The older *final-render* release is not updated by this workflow.
- **Engine / style:** the user's FIXED STYLE engine (`src/engine`), extended with new scenes (`src/film/scenesA.tsx`, `scenesB.tsx`, `world.tsx`), locked characters (`src/film/characters.ts`) and a shot-by-shot script bound to the narration (`src/film/script.ts`, timings in `src/film/data/paras.json`, derived from `narration/narration.wav`).
- **Audio:** narration (primary timing), procedurally synthesised quiet ambience/SFX (`scripts/mix-audio.mjs`), BGM looped at 0.0167 volume (6× quieter than the first cut).
- **Rendering:** only on GitHub Actions — `.github/workflows/render.yml` (26 parallel chunks → concat → audio mix → verify → release) and `stills.yml` (review stills). Nothing secret is stored in the repo.
- Storyboard: `narration/storyboard.md`; QA: `npx tsx scripts/qa-film.tsx check`.

## v2 — sync & lip-sync pass
- `scripts/analyze-audio.py` → `src/film/data/voice.json`: real per-frame loudness of `narration.wav` + every audible pause.
- `src/film/sync.ts`: sentence / quote boundaries are **estimated** from text length and nearby audio pauses. They are not forced-aligned to words and require review.
- Mouth animation follows a frame-local RMS envelope of the narration during attributed dialogue, without carrying sound into the next frame; vowel shapes and dialogue boundaries are estimated from text and pauses, not phoneme-aligned. Manual correction / forced alignment is still needed for accurate lip-sync.
- Engine: walks speed up when they would otherwise arrive after the next spoken line; side-business can no longer delay narration. Camera director fills every narration gap with push-ins / pull-outs / pans and cuts to a character when the narration names them. Every previously-static narration beat now gets motivated acting (feelings from the words, glances, reactions).

## Preview and current limitations
`npm install && npm run dev` plays the original narration with the Remotion preview; `npm run build` copies the WAV beside the built HTML so it remains seekable. The final render workflow mixes audio separately, so preview audio is not added to the render composition.

The short boarding shot stages all eleven passengers in a time-compressed sequence, ending in the next shot’s seating layout; crossings overlap because the narration allows only 4.5 seconds. Motion and continuity still need full video review. Automated QA distinguishes actual clipped movement / dialogue from the engine’s post-roll; visual continuity and cue drift still need shot-by-shot review against the audio. The existing pause-based cues are not verified word-level alignment. The storyboard also requests a boat-moving narration insert that is not present in the supplied recording.

Bengali typography uses locally bundled Hind Siliguri fonts from Google Fonts (OFL license in `public/fonts/OFL.txt`), so the browser and Remotion renders do not rely on external font servers.
