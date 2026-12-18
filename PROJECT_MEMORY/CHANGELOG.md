# CHANGELOG
## 2026-12-10 — Project recovery & memory creation
- Recovered project from user attachments (skill ZIP, Part 09 ZIP, Part 01 MP4). ZIP integrity OK.
- Verified: Part 01 style/metadata, Part 09 music SHA = manifest, VO 87.07 s MP3-in-.wav, SFX durations, image sizes/formats, duplicated prompt blocks in Part 09 prompt, stale reports vs VO file.
- Restored into repo without modifying originals: `animated-shorts-kit/`, `Attack_on_Titan_Part_09/`, `reference_videos/Part_01_reference_7f82f372.mp4`.
- Created `PROJECT_MEMORY/`: PROJECT_HANDOFF, MODEL_HANDOFF, MASTER_PRODUCTION_RULES, PROJECT_INDEX, EPISODE_TRACKER, PRODUCTION_NOTES, ASSET_REGISTER, VISUAL_CONTINUITY, KNOWN_ISSUES, CHECKSUMS.sha256, CHANGELOG.
- User confirmed stickman 3D (Part 01) style for continuation. Re-uploaded MP4/ZIP SHA-identical to first copies (no change).
- Backup: originals bundle in /artifacts (see report). Repo changes committed on session branch.
- Next: Part 09 stickman build (timeline → scenes → gates → preview → render).

## 2026-12-10 — Part 09 completed
- Built+rendered Part 09 stickman-3D final (87.21s, 540×960, 2613f): `Attack_on_Titan_Part_09_Final.mp4` SHA 4a3b0eac…96ef in /artifacts + repo root.
- New code: `09_trost/Part09.tsx`, `Root09.tsx`, `src/part09_index.ts`, `public/part09/` audio copies. User waived 90s gate.
- Next: Part 10 on user VO supply.

## 2026-12-10 — Part 09 engine v2 replaces custom v1
- User required skill-engine fidelity (examples). Rebuilt as src/videos/02_part09 (engine Video/takes/rig/gates), gates PASS, rendered 2612f/87.38s SHA bfc0b1d1…85e3 → /artifacts + repo root. Custom v1 preserved superseded.

## 2026-12-10 — Part 10 completed (engine 03_part10)
- Burst-aligned captions (sync fix vs Part 09 paragraph-proportional), per-beat locations, gates PASS, 2404f/80.51s SHA 21cac2a8…1902 in /artifacts + repo root. Next: Part 11 on user VO.

## 2026-12-10 — Part 11 completed (engine 04_part11)
- Rooftop rescue/Titan occlusion disappearance (non-graphic), burst-synced captions, gates PASS, 2073f/69.34s SHA 31f997c2…9e87 in /artifacts + repo root. Next: Part 12 on user VO.

## 2026-12-18 — Part 12 completed (engine 05_part12)
- Full 3D cinematic continuation from Part 11 cliffhanger. Pure Titans modeled in 3D, complete Maneuver Gear with cables/gas FX, per-beat environments, ending cliffhanger text. Gates PASS, 2697f/90.20s SHA f553046f…e82e in /artifacts + repo root.
