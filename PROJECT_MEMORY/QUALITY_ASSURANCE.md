# QUALITY ASSURANCE (hard rules)

Gates (engine/check/gates.ts) must PASS before any render: LOGIC, FLOOR, CAMIN, CAMFACE, CROP,
OCCL, FGBLOCK, AUDIO (files exist, music ≤0.15, SFX ≤0.08), DURATION (≥90s or recorded waiver).
3D checks every part: character-vs-geometry intersection, foot grounding/float/sink, camera clipping,
prop teleporting, face/clothing stability between shots, lighting flicker, caption safe zones.
Process: gates -> stills (every shot) -> fix top defects -> re-gates if camera/stage changed ->
fast preview -> probe (ffprobe+ loudnorm) -> contact sheet of final MP4 -> publish.
Never mark a check passed unless actually performed; record failures in KNOWN_ISSUES (project) +
production_knowledge/ERRORS_AND_SOLUTIONS.md (verified fixes only).
Git hygiene: check `git log` for bot commits (node_modules auto-commits break pushes, HTTP 413);
commit specific paths only, never `git add -A`; verify ls-remote after push.
