# PART_05_LESSONS_LEARNED

Part 05 (79.96s, user-approved duration waiver) — belt-problem arc + mysterious cadet.

## What worked (keep)
1. **Duration-first intake:** ffprobe in the first minutes caught 79.96s <90s before any
   build; waiver question asked in the same turn as the inspection report. No wasted build.
2. **Reuse stack:** Part 04 story folder + set + cadet/shadis looks copied; only NEW work was
   the `annie` look, belt_clicks SFX, and staging. Build reached gates PASS same session.
3. **Far-side watcher rule (Part 04 lesson) applied proactively:** pole-beat watchers parked
   north/far-west; gates passed after 2 fix rounds instead of Part 04's 4.
4. **Hash-first + montage inspection:** Parts 05 ZIP had 53 files; new cadets (8) verified via
   one ffmpeg tile sheet instead of 8 separate image reads. Duplicates (4 md5 groups) reported.

## Problems hit (verified fixes)
1. **T() prefix tokens again (×3):** `ينجح`→`وينجح`, `التنافس`→`والتنافس`, `المعدات`→`فالمعدات`.
   Permanent rule: grep the generated WORDS list for the exact token before writing takes.ts.
2. **Travel-arc FGBLOCK:** failures clustered in first ~15 frames of a take (camera travelling
   from previous take crosses watcher positions south of pole). Fix: watchers NORTH of subjects
   (z < subject z) are never in the south travel arc. South-side watchers only when camera
   azimuth is stable & same-side as previous take.
3. **Sandbox resets killed the render 3×** (Part 05 attempts 1–2 died; attempt 3 monitored
   in-turn to completion, 2399f ≈ 38 min ≈ 0.95 s/frame). Mitigation: commit-before-render
   (story survived every reset); final successful render monitored in-session.
   Improvement for Part 06: chunked render (--frames ranges, commit each chunk) for >90s parts.
4. **Bot node_modules commits** again threatened the push pack (413). No bot commit landed
   this time before publish; procedure verified Parts 03–04 stands (reset to clean base,
   re-add only deliverables, fast-forward push). Always check `git log` before pushing.

## Character notes for Part 06
- Annie look (`annie`) works: blond bob, calm neutral reads "mysterious" in CU/MS. Keep unnamed
  on screen until narration names her.
- Part 05's supplied cadet refs are headshots with filename banners — identities match Part 04
  turnaround looks; engine looks unchanged (correct per reuse rule). Reiner/Jean/etc. headshots
  verified but intentionally NOT given distinct looks (narration names none; generic `cadet` used).
- Shadis slick-hair reads slightly cap-like in CU (Part 04 note still applies).

## Unresolved / limits
- Preview 540×960 fast-post; final 1080/4K on user machine (Video/Video4K comps).
- Balance "success" is pose-based (present/stable vs pull/slump cycle) — no true physics sim.
- Reset risk remains for any uncommitted >10 min render; chunking is the Part 06 fix.
