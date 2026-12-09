# Learning Log — chronological lessons (newest last). Never overwrite; append.

## 2026-12-08 · Part 01 · Camera/framing
- Problem: EWS takes on huge wall props failed CROP centre-out for whole takes; fog washed frames at 40m+.
- Cause: prop half-extents [30,8] too big; big-size rects sit low; day fog near/far too close.
- Correction: WS + half-extents ≤[5,6,2] + sy 0.3; keep camera-subject ≤20m; verify with stills.
- Result: gates PASS after stills. Lesson: stills first, checker only names the fault.

## 2026-12-08 · Part 01 · Characters
- Problem: engine cast was 1930s white-ball demo; channel/source refs are anime children.
- Correction: added eren/mikasa/armin to LOOKS+SHAPES in chars/ AND chars_full/ (+ scarf field in bodyTex).
- Result: consistent child trio across shots. Lesson: patch BOTH light tiers or Full render breaks.

## 2026-12-08 · Part 01 · Titan builds
- Problem: teeth hidden by trapezius sphere; dust spheres read as glowing eggs.
- Correction: teeth/jaw forward (+z) below eye line; dust = radial-gradient sprites opacity ≤0.15.
- Result: readable Colossal above parapet. Lesson: anatomy layers + sprite dust (see ERRORS_AND_SOLUTIONS).

## 2026-12-08 · Part 01 · Process
- Problem: sandbox reset wiped uncommitted render+assets twice.
- Correction: commit+push at every milestone BEFORE rendering; keep finals in repo artifacts/.
- Result: no work lost since. Lesson: git is the durable store, /artifacts is a cache.

## 2026-12-09 · Part 02 · Timeline/audio
- Problem: script vs ASR wording drift risk; T() word lookup throws on wrong token.
- Correction: sentence windows from ASR+silencedetect; captions use SCRIPT wording; T() tokens must match script exactly (incl. prefixes).
- Result: 95.48s part passed gates first try after token fix. Lesson: probe audio before anything (ffprobe).

## 2026-12-09 · Part 02 · Staging
- Problem: carried kids floated (FLOOR gate); foreground extras blocked CU subjects (FGBLOCK); people crossed paths (PP).
- Correction: carried = sit:true + y+0.34; keep CU sight-lines clear; stagger walk lanes ≥0.9m.
- Result: gates PASS. Lesson: design lanes/sight-lines on paper (solids map) before writing stage.ts.

## 2026-12-09 · Part 03 · Age transition + cadets
- Problem: morphing child->cadet faces unrealistic and unsupported.
- Correction: same positions, swap who at transition second inside one beat (sis: child trio -> cadet trio).
- Result: clean time-cut. Lesson: swap-in-place beats morphing; camera keys name both casts.

## 2026-12-09 · Part 03 · Assets
- Problem: ZIPs contain many md5-duplicate images under different names; some mislabeled (modern park tower, teen posters).
- Correction: md5sum whole package first; visually inspect only unique+new; report groups.
- Result: saved inspection time; avoided wrong references. Lesson: hash before reading.

## 2026-12-09 · Part 04 · Assets/duration (inspection phase)
- Finding: Part 04 cadet refs are turnaround sheets (front/side/back) — better back-view lock than Part 03 single poses; same identities.
- Finding: voiceover_part_04 = 86.28s < 90s gate. Per master instructions: STOP before final production, report, await waiver/re-record.
- Lesson: ffprobe EVERY voiceover on arrival, even trusted user files; duration decides gates before any build.
