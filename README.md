# মোমেনা — Remotion 2D film (code-based SVG animation)

*"যে বিধবাকে ধানচোর বলছিলাম, বন্যার রাইতে তার দেখানো পথেই বাঁচল এগারোজন মানুষ"* — 21 min 16 s, 1920×1080, 30 fps.

- **Final video:** see the *final-render* release (`Momena_Flood_Final.mp4`) and the `final-video` artifact of the *Render film* workflow.
- **Engine / style:** the user's FIXED STYLE engine (`src/engine`), extended with new scenes (`src/film/scenesA.tsx`, `scenesB.tsx`, `world.tsx`), locked characters (`src/film/characters.ts`) and a shot-by-shot script bound to the narration (`src/film/script.ts`, timings in `src/film/data/paras.json`, derived from `narration/narration.wav`).
- **Audio:** narration (primary timing), procedurally synthesised quiet ambience/SFX (`scripts/mix-audio.mjs`), BGM looped at 0.1 volume.
- **Rendering:** only on GitHub Actions — `.github/workflows/render.yml` (26 parallel chunks → concat → audio mix → verify → release) and `stills.yml` (review stills). Nothing secret is stored in the repo.
- Storyboard: `narration/storyboard.md`; QA: `npx tsx scripts/qa-film.tsx check`.
