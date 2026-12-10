# ASSET_REGISTER (verified by inspection 2026-12-10)
## Originals received (SHA-256 in CHECKSUMS.sha256)
- skill ZIP `ff17a2d2-….zip` → extracted `animated-shorts-kit/` (74 files, integrity OK)
- Part 09 ZIP `9bace6ae-….zip` → extracted `Attack_on_Titan_Part_09/` (75 files, integrity OK)
- Part 01 MP4 `7f82f372-….mp4` (19,969,476 B) → `reference_videos/Part_01_reference_7f82f372.mp4`

## Part 09 audio (actual measured)
| File | Real format | Duration | Notes |
|---|---|---|---|
| `audio/voiceover_part_09.wav` | **MP3** mono 44.1 kHz 128 kb/s (ID3/Lavf63.1.102) | **87.07 s** | Misnamed; copy as .mp3 to public/. Silences ≥0.4 s at 4.45–4.85, 9.62–10.09, 16.29–16.70, 22.75–23.39, 32.45–32.97, 67.73–68.14, 82.70–83.11 |
| `audio/background_music_part_09.mp3` | MP3 stereo 48 kHz 160 kb/s (+embedded cover) | 380.06 s | SHA-256 `2328c7ed…c740` = manifest (byte-identical Part 08 copy) |
| `audio/part_09_sfx/*.wav` ×7 | WAV mono 44.1 kHz 16-bit | 12 / 8 / 10 / 2.5 / 10 / 4 / 5 s | Reused Part 08 SFX (01,02,09,15,16,17,18) |

## Part 09 visuals
- Cadet portraits ~300×176 px PNG (Eren, Mikasa, Armin, Jean, Connie, Sasha, Annie, Historia, Reiner, Bertholdt, Ymir, Keith) — IDENTITY REFS ONLY.
- JPEG-in-.png (preserve originals): armin_child, carla_yeager, colossal_titan, eren_child, hannes, mikasa_child.
- Environment thumbs ~241×137 px (training/barracks/dormitory…); objects ~173×144 px.
- New schematics (planning only): trost_district_layout 1600×1100, wall_rose_trost_gate 1600×900, colossal distant silhouette 1400×1100.
- 6 cinematic images: **MISSING — prompt .txt only** in `image_generation_prompts/`.

## Engine (animated-shorts-kit/code)
Remotion 4.0.545, three 0.187, @react-three/fiber 8.18. Template story only (`01_example`);
no Part 01–09 story code in any ZIP. Node ≥? (lockfile present; recovery host Node v24.22.1, no system ffmpeg/python3 — media tools via npm ffmpeg-static used for verification only, not committed).

## Part 09 final (2026-12-10)
- `Attack_on_Titan_Part_09_Final.mp4` 16MB, SHA-256 4a3b0eac9f60ef2d52ad849afdaed25cde9a887892531827a8eb41c51dce96ef, 540×960@30, 2613 frames, 87.21s, H.264+AAC (Remotion chunked render, Part01 delivery spec; 1080p comp `Part09` registered for re-render on user machine). Locations: /artifacts/, repo root.
- Production code: `animated-shorts-kit/code/src/videos/09_trost/` + `part09_index.ts`; audio copies `code/public/part09/`.
