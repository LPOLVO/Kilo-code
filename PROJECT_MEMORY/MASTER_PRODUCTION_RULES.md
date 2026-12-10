# MASTER_PRODUCTION_RULES — Attack on Titan Darija Series (Part 01–09+)
Permanent rules for every future episode. Sources: `animated-shorts-kit/SKILL.md`,
`animated-shorts-kit/references/01,03,06,08,09`, `animated-shorts-kit/code/CODE_README.md`,
`Attack_on_Titan_Part_09/video prompt part 9.txt`, verified Part 01 video. If a source conflicts,
verified rendered output (Part 01) wins for style; this file flags known conflicts.

## Identity (do not mix projects)
- Active series: **Attack on Titan — Moroccan Darija recap, stickman-3D cartoon** (user's own term, matches Part 01 frames).
- Engine/kit (`animated-shorts-kit`) is a *tool*, not the series identity. Its "What About Bdarija
  blue-hoodie character" text and 1930s grocery/downtown demo cast are legacy references — never
  substitute them into this series, and never impose this series' stickman style on other projects.
- Delivery: vertical 9:16. Preview renders 540×960 (Part 01 verified), final `Video` 1080×1920, 30 fps, H.264+AAC.

## Audio (mandatory intake order)
1. User-supplied voiceover FIRST, background music SECOND. Never invent/synthesize/replace either.
2. Voiceover is the master clock: align shots, captions, mouth/expressions, SFX to measured audio.
3. Mix defaults: voice 100%, music 15% (0.15, duck under speech if needed), SFX 8% (0.08, only when motivated, never over speech).
4. Duration: skill gate = ≥90 s (`gates.ts` DURATION). **Known conflict:** Part 01 delivered at 72.32 s;
   Part 09 voiceover is 87.07 s. Never pad silence/loop to fake duration — needs explicit user waiver (record in `GATE_WAIVERS` with reason) or a longer recording.

## Visual style (established by Part 01, verified 2026-12-10)
- White round-head cartoon characters with stick limbs, coloured hair/clothes per character
  (engine `chars/rig.tsx` LOOKS), chunky coded 3D sets (brick walls/gates, tiled floors, simple houses).
- Darija captions bottom-centre, white with dark outline, must match recorded voiceover exactly.
- Signage text in-set (e.g. «سور ماريا») is part of the look. No soccer/anime-photo inserts in final video.
- Sense of scale via set + camera; characters must stand on floors (y≈0), no sinking/floating/intersection.

## Characters (canon lock)
- Cadet era only for Part 09: Eren (dark brown hair, green eyes), Mikasa (straight dark hair, red scarf),
  Armin (blond, blue eyes), Jean, Connie, Sasha, Annie, Historia, Reiner, Bertholdt (background only).
- Identity thumbnails in Part 09 pack (~300×176 px) are **reference only** — not models, never stretched to full frame.
- No adult redesigns, no cloned/swapped faces, no invented dialogue/actions for background cadets.

## Environment & canon lock (Part 09)
- Trost District is on **Wall Rose** (not Shiganshina/Wall Maria). Medieval walled town: stone streets,
  timber/plaster houses, tiled/slate roofs, huge pale wall. Localized breach at Trost's **outer gate only** —
  never claim all of Wall Rose fell. Non-graphic: no blood/injuries/corpses/close impacts.
- Story order/scene plan: `Attack_on_Titan_Part_09/video prompt part 9.txt` (12 shots, do not reorder, no spoilers past Part 08, cliffhanger → Part 10).
- Schematics (`trost_district_layout_reference.png` etc.) are planning aids, not final art/maps.

## Camera, light, editing
- Continuous takes, travel/push-in over cuts; slow push-ins, vertical reveals for the Titan;
  controlled movement only during alarm. Framing solver in `engine/camera/` (see `references/03_CAMERA_GRAMMAR.md`).
- Light tiers Lite (default) / Full (sun-following face shading) — preview both, pick per episode (`references/08_PREMIUM_LIGHT.md`).
- Every version kept (v1, v2…), never overwrite renders.

## 3D QC gates (hard, before render — `engine/check/gates.ts`)
LOGIC (no person/object intersection), FLOOR (no sunk/floating), CAMIN (camera not inside geometry),
CAMFACE (camera ≥0.5 m from heads), CROP (face not cut), OCCL (subject hidden ≥5 frames),
FGBLOCK, AUDIO (files present), DURATION. Waiver only with written user-accepted reason.
Watch the FULL preview start-to-end before final render. Never claim a fix without verifying.

## Files & honesty
- Never delete/rename/overwrite originals; fix misnamed files only on copies in `code/public/<story-id>/`.
- A prompt is not an image; a script is not a voiceover; a scene is not a video. Report missing assets honestly.
- Update `PROJECT_MEMORY/*` after every meaningful stage (handoff, tracker, asset register, issues, changelog).
