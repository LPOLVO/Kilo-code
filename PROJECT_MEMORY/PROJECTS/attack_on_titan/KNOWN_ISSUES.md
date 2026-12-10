# KNOWN ISSUES — Attack on Titan series (open first when resuming)

1. MARCO REFERENCE MISSING (P07 blocker): no verified marco_bott_cadet.png in Parts 01-07 archives.
   Candidates logged in Attack_on_Titan_Part_07/references/reference_sources.txt (verify cadet-era
   uniform before use). Until acquired: keep Marco shot conservative, never substitute Jean/Connie.
2. TRAINING FOREST REFERENCE MISSING (P07): no forest image/set exists. Don't fake; reuse valley refs or omit.
3. Low-res bannered refs: cadet headshots ~300px with filename banners (P05-P07 packages). Best locks:
   Part 04 turnaround sheets (repo aot-part04/characters/) for trio/Shadis.
4. Sandbox resets wipe uncommitted files + kill long renders (hit P03 x2, P04 x1, P05 x3).
   Mitigation REQUIRED: commit before render; monitor render in-session; chunked renders for >100s parts (planned P07+).
5. Bot auto-commits node_modules -> push HTTP 413. Fix: reset to last clean commit, re-add deliverables only,
   fast-forward push. Check `git log` before every push. Never `git add -A`.
6. Cloud previews are 540x960 fast-post (flat look, foggy far wides). Finals 1080/4K on user machine.
7. Shadis hair reads cap-like in CU (slick + tan). Darken/grey if he gets a Part 07 CU; verify in stills.
8. No true physics/camera-verified 3D balance sim: balance acted via pose/turn/act cycles (honest limit).
