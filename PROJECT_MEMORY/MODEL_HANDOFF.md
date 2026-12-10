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
- Part 09: assets complete (script, shot plan, music SHA-verified, 7 SFX, refs, schematics, 6 image prompts);
  **voiceover present: 87.07 s, MP3 misnamed `.wav`** (mono 128 kb/s). No story code/timeline/render yet.
  Six anime images were never generated (prompt files only) — not needed if continuing Part 01 style.

## Known blockers/conflicts (see KNOWN_ISSUES.md)
1. 87.07 s < 90 s gate → needs user waiver or longer recording. Do not pad.
2. Misnamed originals (voiceover .wav=MP3; 6 .png=JPEG) — copy+rename only in `public/`.
3. Part 09 reports predate voiceover filing ("no WAV") — superseded, see CHANGELOG.

## Next logical step (Part 09 production, in order)
1. Style CONFIRMED by user 2026-12-10: stickman 3D (Part 01 style). Duration: build to supplied 87.07 s VO as master clock per user's "continue" instruction; strict 90 s gate needs longer VO or explicit waiver in GATE_WAIVERS — flagged in report, do not pad.
2. `mkdir code/public/part09`, copy voiceover (as .mp3) + music + scheduled SFX; set `AUDIO` in story `set.tsx` (0.15 / 0.08).
3. Generate word timeline from VO (`engine/tools/timeline.py`), build `code/src/videos/09_trost/` (timeline/stage/takes/set/look/solids):
   Wall Rose + Trost outer gate set, cadet characters (engine rig, cadet colours), Colossal Titan reveal (silhouette/scale, non-graphic), dust breach, alarm, reactions, cliffhanger caption «يتبع — الجزء العاشر».
4. Run `npm run gates` (fix hard gates; FLOOR/CAMIN/CAMFACE incl.), stills Lite+Full, preview, full watch, iterate v1→v2, final 1080×1920 render.
5. Update EPISODE_TRACKER / ASSET_REGISTER / PRODUCTION_NOTES / VISUAL_CONTINUITY / KNOWN_ISSUES / CHANGELOG.
