# Attack on Titan — Part 04 — Asset Manifest

Verified by extraction, visual inspection of every NEW image, md5 duplicate
detection (within package + vs Parts 01–03), full read of both .txt files
(script 39 lines; prompt 1432 lines, 14-shot storyboard), ffprobe/loudnorm/
silencedetect on both audio files, and ASR alignment vs the script.

## Inventory — 35 files, all readable

Voices/music: `audio/voiceover_part_04.wav` (really MP3 mono, ffprobe),
`audio/background_music_part_04.mp3` (380.06s — md5-identical to Parts 01–03 track).
Texts: `soundover_part4.txt`, `video_prompt_part_4.txt` (note: prompt-referenced
names differ slightly from actual filenames).

### Characters — identification report
| Reference | Identity | Version | Verified |
|---|---|---|---|
| eren_cadet.png | Eren Yeager | Cadet TURNAROUND sheet (front/side/back/¾): dark hair, teal eyes, tan jacket, cream shirt, white trousers, harness straps, tall boots | Yes — NEW file vs Part 03 (same identity, better lock incl. true back view) |
| mikasa_cadet.png | Mikasa Ackerman | Cadet TURNAROUND (front/side/back): black bob, **red scarf front+side**, tan jacket, white trousers | Yes — scarf confirmed; back view = natural continuation |
| armin_cadet.png | Armin Arlert | Cadet TURNAROUND (front/side/back/¾): blond bob, blue eyes, tan jacket, white shirt/trousers | Yes |
| keith_shadis.png | Keith Shadis | Instructor: bald, goatee, stern lined face, long olive coat, grey shirt, white trousers, tall boots | Yes — game-art style |
| generic_cadets.png | Background cadets | 12-figure lineup in cadet uniform (anime style) | Yes — group reference only |
| cadet_uniform_reference.png | Military uniform | Faceless mannequin full uniform (same as Part 03) | Yes |
| cadet_group_reference.png | Cadet group | Poster: trio front + cadets + green Scout flag | Yes — composition ref only (flag = Scout Regiment, not copied as 104th banner) |
| (child refs) | — | No child images in this ZIP (cadet-only episode, per master §6) | n/a |

### Environments / objects — actual contents
NEW, visually inspected:
- `environments/training_platform.png` — ODM balance-test rigs: A-frame tripods with suspended
  cadets in a rocky field, instructor + watching cadets → THE Shot 07/08/10 lock
- `environments/training_area_background.png` — rocky training valley, watchtower, lake, fence
- `environments/military_training_ground.png` — 3D-render training valley: watchtower+stairs,
  fence, barracks right, rock walls (wide establishing ref)
Repeats / duplicates (md5 groups):
- refugee_shelters = dust_reference = temporary_shelters = wooden_carts (camp aerial)
- refugee_camp = refugee_bags (tent street)
- cadet_training_area = training_obstacle_course = training_rope_system (Part 03 cadet drill still)
- refugee_crowd = stone_debris (crowd backs)
- military_barracks = wooden_training_equipment (camp aerial variant)
- military_training_ground is UNIQUE in Part 04 (e92f…; the group above is a0da…)
- trost_district.png, wall_maria.png, wall_rose.png, evacuation_route.png — carried from earlier parts
- objects/cadet_uniform_details.png + three_dimensional_maneuver_gear.png — md5-identical to Part 03
  (harness-pole training still + ODM design sheet) — already locked

Missing vs prompt §3 expectations: `equipment_belt_reference.png` (referenced in
Shot 07/10) is NOT in the ZIP — the ODM design sheet covers the belt/gear look.
No damaged/corrupt files.

## Audio analysis — DURATION GATE FAILURE
- Voiceover: **86.28s** (MP3 mono 44.1kHz despite .wav name), −23.02 LUFS,
  TP −3.05 dB. **86.28s < 90s hard minimum** → gates.ts DURATION will FAIL
  without an explicit user waiver (Part 01 precedent) or a re-record ≥90s.
  Per master §4: STOP before final production until decided. No padding/cutting.
- Music: 380.06s, same track as Parts 01–03, −11.86 LUFS/TP +1.74 (mix at 12–15%).
- Script vs recording: ASR matches the Darija script sentence-for-sentence
  (14 units, order preserved, all present). [short pause] beats ~24.7s, ~83.9s.

## Timeline (from ASR windows; script wording verbatim for captions)
newchapter 0.00 · newcadets 8.06 · motivations 12.82 · erendetermination 18.98 ·
instructor 24.74 · firsttraining 32.60 · gear 41.84 · mikasa 53.14 · armin 55.78 ·
erenfail 58.46 · attempts 61.36 · frustration 67.68 · mystery 74.32 · cliff 80.18 → 86.28

## Production plan (pending duration decision)
- Story `05_aot_part04` copied from Part 03; new `shadis` look (bald/slick pale hair,
  olive long coat = vest outfit olive, grey shirt, white pants, scale 1.06 wide 1.12).
- Set: training ground reuse (rig/barracks/harness pole from Part 03) + A-frame
  balance rigs added (training_platform ref); cadet rows = generic `cadet` look.
- Balance staging: Mikasa2 upright stable at pole (idle, neutral), Armin2 slight
  wobble (turn/look), Eren2 repeated struggle (pull/slump cycles) — restrained, no reveal
  of the equipment cause. Shadis walks the line inspecting.
- SFX all generated: marching footsteps, instructor steps, wood/rope creaks,
  balance swing creaks, soft failure thud, distant cadet murmur, wind.
- Knowledge base §12: `production_knowledge/` seeded this part (see LEARNING_LOG).
