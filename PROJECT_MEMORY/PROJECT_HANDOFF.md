# PROJECT_HANDOFF — Recovery Report
Date: 2026-12-10 · Recovered by replacement model from workspace files only (no prior-chat memory used).
Mode: preserve everything, no deletions/renames/overwrites of originals. Originals restored as-is:
`animated-shorts-kit/` (skill ZIP), `Attack_on_Titan_Part_09/` (asset-pack ZIP), `reference_videos/Part_01_reference_7f82f372.mp4`.

## 1. Active project
**Attack on Titan — Moroccan Darija vertical recap series** (Parts 01–09 per user + in-pack docs),
rendered with the Remotion/Three.js engine in `animated-shorts-kit/code/`.
Parts 01–08 were delivered (user statement; Part 09 sources confirm Part 08 continuity).
**Part 09 is the active, unfinished episode.** It is NOT a rendering of the skill's
"What About Bdarija" blue-hoodie series — that skill text is the generic engine/channel kit;
do not impose its character design on this series (see Conflicts).

## 2. Last verified completed stage
- **Part 01 final video — VERIFIED by inspection:** `reference_videos/Part_01_reference_7f82f372.mp4`
  (original attachment `7f82f372-….mp4`), `comment: Made with Remotion 4.0.548`, 540×960 (9:16), 30 fps, 72.32 s, H.264+AAC.
  Frames verified: white round-head/stick-limb cartoon characters in coded 3D brick sets (Wall Maria gate,
  tiled plaza, red-roof houses), Darija captions bottom. This is the established rendered style.
- **Part 09 asset preparation — VERIFIED:** ZIP integrity OK; music SHA-256 matches manifest byte-for-byte;
  Darija script (Trost/Wall Rose, Colossal Titan breaches outer gate, cliffhanger → Part 10), 12-shot plan,
  6 image prompts, reused refs, 7 SFX. **Plus a voiceover WAV/MP3 added after the reports were written**
  (see §6) — reports predate it and still say "no WAV".
- Parts 02–08 videos/code: **claimed completed by user, NOT present in this workspace** (see §6).

## 3. Existing assets/resources found (verified, not filenames only)
- Skill kit: 74 files — Remotion 4.0.545 engine (chars rig, camera solver, look/premium light, checkers/gates),
  template story `src/videos/01_example` only, references 01–09, legacy library. Renders 1080×1920 `Video` + 540×960 `Preview`.
- Part 09 pack: 75 files — cadet identity thumbnails (~300×176 px, anime portraits, e.g. `eren_cadet.png`),
  environment thumbnails (~241×137 px), objects refs, 3 large planning schematics (1600×1100 / 1600×900 / 1400×1100),
  `video prompt part 9.txt` (32,964 B), `video soundover text part 9.txt`, music MP3 (380.06 s, stereo 160 kb/s),
  7 SFX WAV (2.5–12 s each), production reports, 6 image-generation prompt files.
- Voiceover Part 09: **present** — `audio/voiceover_part_09.wav` is actually **MP3** (ID3/Lavf63, mono 128 kb/s), **87.07 s**.
- Reference Part 01 video (above) + frames extracted during recovery.

## 4. Production workflow recovered (source of truth, in order)
1. Intake gates first: user voiceover, then user background music — never invent/substitute (`SKILL.md`, `references/01_WORKFLOW.md`).
2. Voiceover = master clock; align shots/captions/SFX to measured audio (`tools/timeline.py`, `gates.ts` DURATION/AUDIO gates).
3. Build story in `code/src/videos/<id>/` (timeline/stage/takes/set/look/solids), presets: music 15% (0.15), SFX 8% (0.08), voice 100%.
4. Hard gates before render: LOGIC/FLOOR/CAMIN/CAMFACE/CROP/OCCL/FGBLOCK/AUDIO/DURATION (`engine/check/gates.ts`, `references/06_CHECKS.md`) — incl. 3D QC: no intersection, sinking, floating, clipping, camera collision.
5. Render Preview (540×960) and Video (1080×1920), watch full video, keep versions v1/v2… never overwrite.
6. Light tiers Lite/Full (`references/08_PREMIUM_LIGHT.md`); camera grammar: push-ins/travel over cuts (`03_CAMERA_GRAMMAR.md`).
   Episode canon for Part 09: Trost on Wall Rose (not Shiganshina/Maria), localized outer-gate breach, non-graphic, no spoilers beyond Part 08, end cliffhanger to Part 10 (`video prompt part 9.txt`).

## 5. Unfinished tasks
1. **Part 09 sceneund code does not exist** — no `src/videos/09_*` story, no Trost/Wall set, no Colossal Titan build, no timeline alignment to the 87.07 s voiceover.
2. Voiceover alignment (word→time) not generated; captions not built.
3. Six cinematic images never generated (prompts only); schematics are planning aids, not scenes.
4. Final mix + render + full-watch QC not done. No Part 09 MP4 exists.
5. Parts 02–08 archives (finals + their story code) missing from workspace — cannot be used as code templates; Part 01 video is the only visual template.

## 6. Missing / damaged / discrepant (verified)
- **Duration gate conflict:** voiceover 87.07 s < 90 s hard minimum (skill + Part 09 target 90–105 s). Part 01 itself is 72.32 s, so the 90 s rule postdates or was waived for earlier parts. Needs explicit user decision (waiver vs longer recording); do NOT pad silence.
- **Misnamed files (originals preserved, do not rename in place):** `voiceover_part_09.wav` is MP3 audio; 6 `.png` are JPEG: `armin_child.png`, `carla_yeager.png`, `colossal_titan.png`, `eren_child.png`, `hannes.png`, `mikasa_child.png`. Fix only on copies placed in `code/public/`.
- **Outdated reports:** Part 09 `README.txt`, `part_09_missing_assets.txt`, `part_09_asset_manifest.txt`, `part_09_audio_report.txt` say no voiceover WAV — superseded by the actual file (2026‑12‑10 02:35, after 2026‑12‑09 reports). Music SHA still matches manifest.
- **Style conflict (load-bearing):** three descriptions coexist — (a) rendered stickman-cartoon Remotion style (Part 01, verified), (b) skill text's blue-hoodie Darija-mystery character, (c) Part 09 pack text's anime-PNG cinematic recap (1080×1920, "no rigged 3D"). Verified delivered style is (a); (c)'s images were never made. RESOLVED 2026-12-10: user confirmed stickman 3D (a).
- Thumbnails are identity references only (~300 px) — not full-body models, must not be stretched to full frame.
- No `PROJECT_MEMORY/` existed before recovery; equivalents were skill `references/` + Part 09 `production_knowledge/` stubs. Repo before recovery contained only `README.md` (initial commit). No prior session found via local recall search.

## 7. Backup status
- Original ZIPs + MP4 intact in attachments, integrity-tested (`unzip -t` OK), SHA-256 recorded in `CHECKSUMS.sha256`.
- Restored copies committed in repo (see CHANGELOG). Additional backup bundle saved by recovering model (see §8 of report / CHANGELOG).
- No original file deleted, renamed, or overwritten during recovery.

## 8. Exact next step
Style confirmed by user (stickman 3D). Duration builds to supplied 87.07 s VO; strict 90 s gate waiver/longer VO still flagged in report — do not pad.
Production sequence once decided: copy audio (correctly named) → `code/public/part09/` → generate timeline from voiceover → build `src/videos/09_trost/` (Wall Rose/Trost gate set, cadet stickman rig reusing engine chars with cadet colours, Colossal Titan silhouette reveal, non-graphic breach/dust) → gates → stills (Lite+Full) → preview → full watch → final render 1080×1920.
