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

## 2026-12-09 · Part 04 · Assets/duration
- Voiceover 86.28s <90s: stopped, reported, user approved documented waiver (Part 01 precedent). Gate passed with waiver, no padding.
- Cadet refs in Part 04 are turnaround sheets (front/side/back) — same identities as Part 03 looks; back-view continuity now evidenced by source.
- Lesson: ffprobe voiceover FIRST on every part; duration decision before any build.

## 2026-12-09 · Part 04 · Camera/staging
- Problem: watchers west of the balance pole blocked Eren on west-azimuth cameras (FGBLOCK/OCCL attempts).
- Correction: park both watchers on far (east) side; rotate base camera to match (az-18).
- Lesson: choose camera azimuth first, then place non-subjects on far side. Token trap repeat: T() needs exact script token incl. prefix (فالمعدات).

## 2026-12-09 · Part 04 · Git/publish
- Problem: bot auto-commits node_modules (20k files) -> push HTTP 413.
- Correction (verified Parts 03+04): backup ref, reset --hard to last clean commit, re-add only artifacts, fast-forward push.
- Lesson: check `git log` for bot commits before every push; never `git add -A` in this repo.

## 2026-12-09 · Part 05 · Intake/duration
- VO 79.96s <90s again: ffprobe first, reported with inspection, user approved waiver (3rd precedent). Gate passed with waiver; no padding/cuts/invented narration ever.
- Lesson: ask the duration question in the SAME turn as inspection completes; never build a >90s-gated story on an unmeasured VO.

## 2026-12-09 · Part 05 · Camera/staging
- Problem: FGBLOCK clustered in first ~15 frames of takes (camera travel arc crosses south-side watchers).
- Correction: watchers NORTH of pole subjects (far side from all south cameras) eliminated the class; az continuity between adjacent takes avoids big arcs.
- Lesson: T() tokens must be grep-checked against generated WORDS (prefix traps: وينجح / والتنافس / فالمعدات — 3 hits this part).

## 2026-12-09 · Part 05 · Assets
- 53-file ZIP with 8 new cadet headshots: verified via one ffmpeg tile sheet (all identities match supplied roles); only Annie needed a look (mysterious cadet), rest stayed generic `cadet` per narration-names rule.
- Lesson: montage-inspect groups of small refs in one read; hash first, open unique/new only.
