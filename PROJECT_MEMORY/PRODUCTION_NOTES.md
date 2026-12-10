# PRODUCTION_NOTES
## 2026-12-10 — Recovery (replacement model, files-only evidence)
- Searched workspace + past-session recall: no prior `PROJECT_MEMORY/`, repo was initial-commit README only; only current session exists locally.
- Extracted both ZIPs to /tmp, integrity OK (`unzip -t`), verified contents by reading docs, hashing music (matches manifest), measuring audio/images with ffmpeg-static (npm, /tmp only), extracting Part 01 frames (5s/30s/60s eye-checked).
- Key discoveries: (1) Part 01 = Remotion stickman style, 540×960, 72.32 s; (2) Part 09 VO exists but is MP3-in-.wav, 87.07 s (<90 s gate; reports predate it); (3) 6 .png are JPEG; (4) no story code for any part in ZIPs; (5) 6 anime images never generated.
- User then confirmed: build in **stickman 3D (Part 01) style**, continue Part 09. Duplicate re-uploads of Part 01 MP4 + skill ZIP verified SHA-identical, no new assets.
- Restored trees into repo unchanged (`animated-shorts-kit/`, `Attack_on_Titan_Part_09/`, `reference_videos/`), created PROJECT_MEMORY system. No original deleted/renamed/overwritten.
- Pending production: Part 09 timeline alignment → `09_trost` story build → gates → stills → preview → full watch → final render. Duration: build to supplied 87.07 s VO as master clock; strict 90 s needs longer VO or explicit waiver recorded in GATE_WAIVERS (see KNOWN_ISSUES #1).

## Technical settings (defaults, from skill)
FPS 30 · Preview 540×960 · Final 1080×1920 · Mix VO 100% / music 0.15 / SFX 0.08 · Light Lite default, Full optional · Silences in Part 09 VO (≥0.4 s @-40 dB): 4.45, 9.62, 16.29, 22.75, 32.45, 67.73, 82.70 (starts) — use with script paragraphs for shot alignment; word timing still needs alignment tool/pass, label estimates as estimates.

## 2026-12-10 — Part 09 production (completed)
- User waived 90s minimum, confirmed stickman-3D style, instructed: finish video to /artifacts without stopping.
- Sandbox fixes: apt libnspr4/libnss3 (Chrome shell), fonts-noto-core (Arabic captions were invisible without Arabic fonts), esbuild install-scripts approve.
- Built standalone Remotion composition (new files only): `src/videos/09_trost/Part09.tsx`, `Root09.tsx`, `src/part09_index.ts`; audio copies `public/part09/` (voiceover.mp3 renamed copy, music, 4 SFX). Engine template/gates not used (no surviving story code; gates.ts DURATION waived by user) — QC done via stills + boundary frames instead, documented deviation.
- Scenes (VO-silence timed): walk→Trost, establishing, calm street, Titan rise (steam, glowing eyes), gate breach (doors swing, dark opening, dust/debris), alarm evacuation, Eren determination, Mikasa/Armin reactions, cliff wide, final backs-to-camera + «يتبع — الجزء العاشر» card. Characters: custom stickmen (Eren brown hair, Mikasa black long hair+red scarf, Armin blond), feet on ground y=0, contact-shadow discs, no wall intersection (gatehouse proud of wall face).
- Captions: Darija chunks (~5 words) proportional by word count per segment — paragraph-accurate, not word-aligned (v2 improvement candidate). Music 0.15 fade-out, SFX 0.08 scheduled, VO master.
- Stills QC fixed: gate doors hidden inside wall → moved proud + dark opening; dust opaque blobs → smaller/softer; Titan barely visible → higher/faster rise + pulled camera; captions invisible → Arabic fonts + zIndex; caption box/clipping → removed box, 39px, padded.
- Render: 540×960 (Part 01 delivery spec) chunked 150+8×300+63 frames (--concurrency=2), concat copy. Verified: 2613 frames exact, 87.21s, audio mean -25.3dB/max -4.2dB, boundary frames clean. Final SHA-256 4a3b0eac9f60ef2d52ad849afdaed25cde9a887892531827a8eb41c51dce96ef, 16MB. Saved /artifacts/Attack_on_Titan_Part_09_Final.mp4 + repo root copy.
