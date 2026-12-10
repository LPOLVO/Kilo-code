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
