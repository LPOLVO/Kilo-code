# PART_04_LESSONS_LEARNED

Part 04 (86.28s, user-approved duration waiver) — concrete lessons + Part 05 improvements.

## What worked (keep)
1. **Hash-first triage** still paid off: 6 duplicate groups found before reading images;
   only unique/new images were opened. Part 04 cadet refs turned out to be turnaround
   sheets (front/side/back) — same identities as Part 03 looks, stronger back-view lock.
2. **Copy-previous-story + gates-first** kept build time low; the harness-pole staging
   from Part 03 reused directly for the balance test (Mikasa/Armin/Eren in turn).
3. **Fast-post render** (exp flags off) again: 2589 frames ≈ 38 min on 2 cores.
4. **Commit-before-render** saved the story twice when sandbox resets killed renders.

## Problems hit (and fixes, all verified in gates/stills)
1. **Voiceover 86.28s < 90s gate.** Master instructions require STOP+report. Fix used:
   explicit user waiver recorded in `solids.ts` GATE_WAIVERS (Part 01 precedent).
   Improvement for Part 05 intake: ffprobe the voiceover in the FIRST shell call and
   ask the waiver question immediately (parallel with inspection, not after build).
2. **T() token prefix trap (again):** `T('mystery','المعدات')` throws; script token is
   `فالمعدات`. Rule: copy the token byte-for-byte from the generated WORDS list.
3. **Watcher blocking on west-side cameras:** with camera az<0 (west), any watcher west
   of the pole blocks the subject. Fix: park BOTH watchers on the far (east) side and
   rotate the base camera to match (attempts: az-18 + east-side watchers). General rule:
   decide camera azimuth FIRST, then place non-subject people on the far side.
4. **Bot commits poison pushes (HTTP 413):** the workspace bot auto-commits node_modules
   (20k files) onto the branch; pushing that history fails 413. Verified fix (Parts 03+04):
   `git reset --hard <last clean commit>`, re-add ONLY artifacts/final files, recommit,
   fast-forward push. Keep a `backup/bot-history-*` ref before resetting.
5. **Sandbox resets kill background renders** (Part 04 render died twice, Part 03 once).
   Mitigation that works: story+assets committed before render; relaunch is one command.
   Improvement: for parts >100s, consider chunked renders (--frames ranges) + ffmpeg
   concat, committing each chunk, so a reset loses at most one chunk (~13 min).

## Part 05 improvements (specific)
- Intake order: extract → ffprobe VO (duration decision first) → hash dups → inspect NEW only.
- Pre-design watcher/camera sides in solids map before writing stage.ts (attempts lesson).
- Add balance-test A-frames were background-only in Part 04; Part 05 can reuse for action shots.
- Shadis look is serviceable but hair reads as a cap (slick + tan). If Part 05 features him
  in CU, darken hair colour toward grey-brown and reduce headK slightly; verify in still.
- Early establishing shots (newchapter/firsttraining/gear) check foggy/small at 540p —
  Part 05: prefer MS on people-group over WS on prop for shot 1, or add sy+push stronger.

## Unresolved / limits
- True 3D character animation (walk cycles exist; balance wobble is turn/pose only).
- Preview is 540×960 fast-post; final 1080/4K render on user machine via Video4K comp.
- Sandbox resets remain a risk for any uncommitted >10 min render; chunking not yet implemented.
