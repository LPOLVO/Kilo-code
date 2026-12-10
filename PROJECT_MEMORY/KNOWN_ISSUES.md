# KNOWN_ISSUES (verified 2026-12-10; never silently "fix" — verify)
1. **DURATION gate:** Part 09 VO = 87.07 s < 90 s hard gate. RESOLVED 2026-12-10: user explicitly waived ("لا مشكلة ان كان الفيديو او ال voiceover اقل من 90s"); final rendered 87.21 s on supplied VO, no padding. Part 01 precedent 72.32 s.
2. **Misnamed files:** `voiceover_part_09.wav` is MP3; 6 Part 09 `.png` are JPEG (armin_child, carla_yeager, colossal_titan, eren_child, hannes, mikasa_child). Originals preserved; rename only copies in `code/public/`.
3. **Stale Part 09 reports:** README/manifest/audio/missing-assets (2026-12-09) claim no VO WAV — superseded by VO file dated 2026-12-10 02:35 in same ZIP. Music SHA in manifest is still correct.
4. **Missing archives:** Parts 02–08 finals + all story code (`src/videos/*` except template) absent. Part 01 video is sole style template.
5. **Missing images:** 6 AI cinematic Part 09 images never generated (prompts only). Not required for Part 01-style build; required only if user switches method.
6. **Style documents conflict:** skill text (blue-hoodie) vs Part 09 pack text (anime PNG 1080×1920) vs verified rendered series (stickman Remotion). RESOLVED 2026-12-10: user explicitly confirmed stickman 3D / Part 01 style. Recorded in MASTER_PRODUCTION_RULES.
7. **Host tools:** recovery sandbox had no python3/ffmpeg initially; verification used npm `ffmpeg-static` in /tmp (not in repo). Timeline tool `tools/timeline.py` needs python3 on render machine or port.
8. `video prompt part 9.txt` contains repeated QC blocks verbatim (lines ~111–259 loop) — harmless duplication from prior model; canonical sections are lines 1–110.
