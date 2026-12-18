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

## Part 12 final (2026-12-18, engine)
- `Attack_on_Titan_Part_12_Final.mp4` 23MB, SHA-256 f553046fff18b50d5d1046445ad4e0fa14c0258c4bdb173000bd69ead556e82e, 540×960@30, 2697 frames, 90.20s. Story `code/src/videos/05_part12/`, audio `code/public/part12/`, pack restored `Attack_on_Titan_Part_12/` (VO 89.89s, new music SHA 2328c7ed3e9d72fb2c3a10dfe32e58616761582f03baebbfb8a8e9e43ab5c740).

## Part 11 final (2026-12-10, engine)
- `Attack_on_Titan_Part_11_Final.mp4` 18MB, SHA-256 31f997c2749759491b62dc1d9fd38127f30d61bb49119cd45c93f1939b319e87, 540×960@30, 2073 frames, 69.34s. Story `code/src/videos/04_part11/`, audio `code/public/part11/`, pack restored `Attack_on_Titan_Part_11/` (VO MP3-in-.wav 69.07s).

## Part 10 final (2026-12-10, engine)
- `Attack_on_Titan_Part_10_Final.mp4` 22MB, SHA-256 21cac2a825fe7838fc771e1b51ef91da2367ba0c73b5f7d88a786bb910b11902, 540×960@30, 2404 frames, 80.51s. Story `code/src/videos/03_part10/`, audio `code/public/part10/`, pack restored `Attack_on_Titan_Part_10/` (VO MP3-in-.wav 80.12s; music SHA = Part09).

## Part 09 final (2026-12-10, engine v2)
- `Attack_on_Titan_Part_09_Final.mp4` 20MB, SHA-256 bfc0b1d14ad64413032a4681dec1093e19ea72e7f4dcf8539baf1604386d85e3, 540×960@30, 2612 frames, 87.38s, H.264+AAC. Skill-engine story `code/src/videos/02_part09/` (VIDEO=02_part09, REMOTION_LOOK=lite). Locations: /artifacts/, repo root.
- SUPERSEDED custom v1 (09_trost standalone): /artifacts/Attack_on_Titan_Part_09_custom_v1_SUPERSEDED.mp4 SHA 4a3b0eac…; user rejected (must match skill examples). Kept for history, do not deliver.
- Audio copies `code/public/part09/` shared by both.
