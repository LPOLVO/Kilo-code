# MODEL_HANDOFF — read this first (any model, no hidden memory needed)
Last updated: 2026-12-10 (recovery model). Full detail: `PROJECT_MEMORY/PROJECT_HANDOFF.md`.

## Where things are
- Repo root: `animated-shorts-kit/` (Remotion/Three.js engine + skill docs, untouched original),
  `Attack_on_Titan_Part_09/` (episode assets/prompts/reports, untouched original),
  `reference_videos/Part_01_reference_7f82f372.mp4` (verified Part 01 final, style template),
  `PROJECT_MEMORY/` (this system). Before recovery the repo held only `README.md`.

## Verified state
- Series: Attack on Titan Darija recap in **Part 01 stickman-3D Remotion style** (540×960 preview, 72.32 s).
- Parts 02–08: completed per user/pack docs, **archives absent** — rebuild shapes only from Part 01 video.
- Part 09: **COMPLETED 2026-12-10** — final video `Attack_on_Titan_Part_09_Final.mp4` (540×960@30, 2613f, 87.21s, SHA 4a3b0eac…96ef) in repo root + /artifacts. Built as standalone composition `code/src/videos/09_trost/Part09.tsx` + `src/part09_index.ts` (new files only, engine originals untouched) because no Part01–09 story code survived; audio copies in `code/public/part09/` (voice renamed .mp3). Six anime images never generated — not needed in stickman style.

## Known blockers/conflicts (see KNOWN_ISSUES.md)
1. 87.07 s < 90 s gate → user waived 2026-12-10; used as-is, no padding. (For Part 10: confirm duration rule with user per episode.)
2. Misnamed originals (voiceover .wav=MP3; 6 .png=JPEG) — copy+rename only in `public/`.
3. Part 09 reports predate voiceover filing ("no WAV") — superseded, see CHANGELOG.

## Next logical step
1. DONE 2026-12-10: Part 09 rendered in stickman style (see Verified state). Regenerate: `cd animated-shorts-kit/code && npm install && npx remotion browser ensure && npx remotion render src/part09_index.ts Part09Preview out/final.mp4` (1080p comp id: `Part09`). Headless-Chrome hosts need Arabic fonts (fonts-noto-core) or captions render blank.
2. Part 10: get user VO first (music file already known — confirm reuse), measure silences, clone Part09.tsx pattern with new segment table/scenes, stills QC → render → verify → update memory files.
3. Optional Part 09 v2: word-level caption alignment, softer dust. Update EPISODE_TRACKER/ASSET_REGISTER/PRODUCTION_NOTES/VISUAL_CONTINUITY/KNOWN_ISSUES/CHANGELOG after every stage.
