# Attack on Titan — Part 02 — Asset Manifest

Verified by extraction, visual inspection of every NEW image, md5 hash comparison
against Part 01 for repeats, full read of both .txt files, ffprobe/loudnorm/
silencedetect on both audio files, and ASR alignment of recording vs script.

## Inventory — 27 files, all readable

Voices/music: `audio/voiceover_part_02.wav.mp3` (95.48s, MP3 mono despite the
`.wav` in the name — verified by ffprobe), `audio/background_music.mp3`
(380.06s stereo; md5-identical to Part 01's track).
Texts: `video soundover text part 2.txt` (39 lines), `video prompt part 2.txt`
(1210 lines, 12-shot storyboard).

### Characters (7) — identification report
| Reference | Identity | Version | Verified |
|---|---|---|---|
| eren_child.png | Eren Yeager | Child | Yes — identical file to Part 01 (md5) |
| mikasa_child.png | Mikasa Ackerman | Child, red scarf present | Yes — identical to Part 01 |
| armin_child.png | Armin Arlert | Child | Yes — identical to Part 01 |
| carla_yeager.png | Carla Yeager | Adult, apron/maroon skirt, long dark hair | Yes — identical to Part 01 |
| hannes.png | Hannes | Adult blond soldier, ODM gear (game-art style) | Yes — identical to Part 01 |
| colossal_titan.png | Colossal Titan | Skinless red muscle, bald pale head | Yes — identical to Part 01 |
| armored_titan.png | Armored Titan | NEW: pale-gold plate over red muscle, white hair, fierce face | Yes — visually inspected, clearly distinct from Colossal |

### Environments (11)
Repeats identical to Part 01 (md5): shiganshina.png, outer_gate.png, wall_maria.png, wall_rose.png.
New, visually inspected:
- `shiganshina_damaged.png` — B&W manga panel of the destroyed wall/district (mood/composition only)
- `inner_gate.png` — brick gate tower with crest + arched doorway (distinct from outer gate)
- `evacuation_route.png` — canal, two evacuation boats, quay crowds (also covers missing evacuation_boats.png)
- `refugee_crowd.png` — crowd backs facing Wall Maria + smoke
- `trost_refugees.png` — refugee tent camp, high angle
- `ruined_home.png` — DISCREPANCY: peaceful mossy village street, not ruined (used as Yeager-home street reference only)
- `damaged_streets.png` — poster art: Armored Titan over burning wall, TEEN Eren back in foreground
  (do NOT use as a child-character reference; mood only)

### Objects (5 present)
city_props.png, marketplace.png, rooftops.png, titan_scale_reference.png,
dust_debris_reference.png — all carried over from Part 01, inspected there.
Expected but MISSING from the ZIP: wooden_carts.png, stone_debris.png,
marketplace_props.png, refugee_bags.png, evacuation_boats.png (covered by
evacuation_route.png), dust_reference.png (covered by dust_debris_reference.png).

## Audio analysis
- Voiceover: 95.48 s (≥90 s gate MET, no waiver), mono 44.1 kHz MP3,
  −23.11 LUFS integrated, TP −0.99 dBTP. 17 silences >0.35 s at −40 dB;
  [short pause] beats land ~32.9 s and ~93.1 s as tagged.
- Music: 380.06 s, −11.86 LUFS, TP +1.74 dBTP (hot alone; at 12% ≈ −18 dB it's safe).
- Script vs recording: ASR (Whisper-small, ar) matches the Darija script
  sentence-for-sentence in order; no missing/extra sentences. One ASR gap
  (27.4–30.0 s) corresponds to «إيرين وميكاسا حاولو يعاونوها» — present in the
  recording timing, merged by the ASR. ASR spelling is phonetic; captions use
  the approved script wording.

## Production facts
- Engine: Bdarija kit (Remotion/Three.js), story `03_aot_part02`, identity warp.
- Timeline: 12 shots on actual voiceover timestamps (0 → 95.48 s).
- Mix (in `set.tsx` AUDIO): voice 100%, music 12%, SFX ≤8% — all SFX generated
  procedurally (wind/rumble/impact/whoosh/chaos/footsteps/murmur/accents) per user instruction.
- Gates: PASS hard=0 waived=0 (warnings only). Stills QC'd across all 12 shots;
  carried-children sit pose, Hannes camera, boats and signs fixed from Part 01 lessons
  (`bdarija-kit/PRODUCTION_LESSONS.md`).
- Armored Titan strikes the INNER gate at 82.90 s (inner_impact.wav + camera KICK);
  Colossal/outside-gate events stay in the opening aftermath only. Non-graphic throughout.
