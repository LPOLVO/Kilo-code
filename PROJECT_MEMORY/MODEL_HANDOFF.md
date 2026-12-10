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
- Part 09: **COMPLETED 2026-12-10 ENGINE v2** (user rejected custom v1) — `Attack_on_Titan_Part_09_Final.mp4` (540×960@30, 2612f, 87.38s, SHA bfc0b1d1…85e3) repo root + /artifacts. Skill-engine story `code/src/videos/02_part09/` (cadet whos added to charparts LOOKS/SHAPES lite+full per CHARACTERS.md Make-your-own; gates PASS with DURATION waiver; Lite premium, cloud render used exp ao=0+nolens+nobloom+shr=2 for 2-core speed). Custom v1 in `09_trost/` superseded.

## Known blockers/conflicts (see KNOWN_ISSUES.md)
1. 87.07 s < 90 s gate → user waived 2026-12-10; used as-is, no padding. (For Part 10: confirm duration rule with user per episode.)
2. Misnamed originals (voiceover .wav=MP3; 6 .png=JPEG) — copy+rename only in `public/`.
3. Part 09 reports predate voiceover filing ("no WAV") — superseded, see CHANGELOG.

## Next logical step
1. DONE 2026-12-10: Part 09 rendered in stickman style (see Verified state). Regenerate: `cd animated-shorts-kit/code && npm install && npx remotion browser ensure && npx remotion render src/part09_index.ts Part09Preview out/final.mp4` (1080p comp id: `Part09`). Headless-Chrome hosts need Arabic fonts (fonts-noto-core) or captions render blank.
2. Part 11: get user VO, measure bursts (silencedetect) for caption sync, clone 03_part10 pattern with new beats/locations, gates → stills → chunk render (exp flags on 2-core) → verify → update memory. Part 10 done 2026-12-10 (2404f, 80.51s, SHA 21cac2a8…).
3. Optional Part 09 v2: word-level caption alignment, softer dust. Update EPISODE_TRACKER/ASSET_REGISTER/PRODUCTION_NOTES/VISUAL_CONTINUITY/KNOWN_ISSUES/CHANGELOG after every stage.
