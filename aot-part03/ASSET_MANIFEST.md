# Attack on Titan — Part 03 — Asset Manifest

Verified by extraction, visual inspection of every NEW image, md5 duplicate
detection across the whole package, full read of both .txt files (37-line
Darija script; 1214-line prompt, 12-shot storyboard), ffprobe/loudnorm/
silencedetect on both audio files, and ASR (Whisper-small, ar) alignment.

## Inventory — 34 files, all readable

Audio: `audio/voiceover_part_03.wav` (really MP3 mono, ffprobe-verified,
102.77s), `audio/background_music_part_03.mp3` (380.06s stereo; md5-identical
to the Part 01/02 track — same music reused by the user).
Texts: `video soundover text part 3.txt`, `video prompt part 3.txt`.

### Characters — identification report
| Reference | Identity | Version | Verified |
|---|---|---|---|
| eren_child.png | Eren Yeager | Child | Yes — md5-identical to Part 01/02 |
| mikasa_child.png | Mikasa Ackerman | Child, red scarf | Yes — identical to Part 01/02 |
| armin_child.png | Armin Arlert | Child | Yes — identical to Part 01/02 |
| eren_cadet.png | Eren Yeager | Teen cadet: short dark hair, teal eyes (determined/angry), tan cropped jacket, cream shirt, white trousers, tall brown boots, ODM hip boxes | Yes — visually inspected |
| mikasa_cadet.png | Mikasa Ackerman | Teen cadet: short black bob, eyes closed/calm, tan jacket, **dark-red scarf at neck**, white shirt+trousers, ODM gear | Yes — scarf present |
| armin_cadet.png | Armin Arlert | Teen cadet: blond bob, blue eyes, tan jacket, white shirt, belt, light trousers (waist-up crop) | Yes |
| cadet_uniform_reference.png | Military uniform | Faceless mannequin: tan cropped jacket, white shirt, brown sash skirt + X harness straps, white trousers, tall brown boots | Yes — THE uniform lock for all cadet looks |
| hannes.png | Hannes | Adult soldier (game-art style) | Yes — identical to Part 01/02 (continuity only) |

### Environments — what each file really contains
Identical to previous parts (md5): wall_maria.png, wall_rose.png,
refugee_crowd.png, evacuation_route.png.
New / inspected:
- `refugee_camp.png` — tent-camp street scene (same image as Part 02 trost_refugees)
- `refugee_shelters.png` — aerial military-style tent camp with carts + watchtower
- `trost_district.png` — aerial walled district (Trost) seen from Wall Rose top, soldiers on parapet
- `military_training_ground.png` — cadets training outdoors, bald instructor, fence, mountains
- `cadet_training_area.png` — DUPLICATE of military_training_ground.png (md5)
- `wooden_training_equipment.png` — DUPLICATE of military_training_ground.png (md5)
- `training_obstacle_course.png` — modern adventure-park steel tower + Colossal head + cadets in
  tank tops/camo: MODERN structure, do not copy literally (composition idea only)
- `training_field_wide.png` — DUPLICATE of training_obstacle_course.png (md5)
- `military_barracks.png` — DUPLICATE of refugee_shelters.png camp aerial (md5)

### Objects — hash duplicates found
- `objects/dust_reference.png`, `temporary_shelters.png`, `wooden_carts.png` — all md5-identical
  to the refugee_shelters camp aerial (no dust/cart close-ups actually supplied)
- `objects/refugee_bags.png` — md5-identical to refugee_camp.png tent street
- `objects/stone_debris.png` — md5-identical to refugee_crowd.png (crowd backs), not debris
- `objects/training_rope_system.png` — md5-identical to military_training_ground.png
- `objects/training_field_props.png` — md5-identical to the obstacle-course poster
- `objects/three_dimensional_maneuver_gear.png` — UNIQUE: ODM design sheet (hip boxes, gas
  cylinders, blades, harness, Japanese text) — the gear lock
- `objects/cadet_uniform_details.png` — UNIQUE: cadet suspended in training harness from a pole,
  rows of cadets + instructor watching — the Shot-10 lock

## Audio analysis
- Voiceover: 102.77s (≥90s gate MET, no waiver), −24.02 LUFS int., TP −2.48 dBTP.
  Silences >0.35s at −40dB map cleanly to the script's [short pause] beats (~36.2s, ~83.3s).
- Music: 380.06s, same track as Parts 01–02, −11.86 LUFS / TP +1.74 (mixed at 12%).
- Script vs recording: ASR segment order matches the Darija script 1:1, all 14
  narration units present in order (hook → refugees → Eren grief → Armin →
  camp/authorities → passage of time → decision → ODM gear → new phase →
  promise question → whisper → يتبع). No missing/extra sentences detected.

## Timeline (voiceover is master; prompt shot list adapted to narration order)
aftermath 0.00 · loss 6.44 · refugees 12.46 · eren 20.20 · armin 30.04 ·
camp 36.16 · order 42.54 · time 49.98 (child→cadet swap ~53.5) ·
decision 56.60 · join 64.92 · odm 71.92 · newgen 83.34 · cliff 90.60 → 102.77

## Production notes
- Engine story `04_aot_part03` (copied from Part 02), identity warp, fast-post render.
- Cadet looks added to both `chars/` and `chars_full/`: eren2/mikasaC/arminC + generic
  `cadet` for background trainees; Mikasa keeps the red scarf (child + cadet).
- Geography (one set): breached inner gate x=17 (Armored silhouette in breach),
  refugee camp with tents centre, training ground with wooden rig + harness pole at x≈-16.
- SFX all generated by the director: wind, titan steps, crowd murmur, whooshes,
  wood-knock training bed, soft accents — music 12%, SFX ≤8%.
- Chronology locks: child looks only before the time transition (~53.5s), cadet looks
  only after; Armin never at the Yeager home; Wall Rose/Sina intact; non-graphic.
