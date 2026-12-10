# MODEL HANDOFF — read this first when taking over (any model)

You are continuing a Moroccan Darija animated-series workspace (repo LPOLVO/Kilo-code,
branch kilo/bold-hash-ohp). Do NOT restart from scratch. State as of Part 07 asset package:

DONE: Part 01 video (72.32s, slideshow v1/v2 superseded by engine rebuild), Part 02 video
(95.51s engine), Part 03 video (102.81s engine), Part 04 video (86.32s engine, waiver),
Part 05 video (79.98s engine, waiver), Part 06 video (116.80s engine) + Part 06 asset ZIP,
Part 07 ASSET PACKAGE zip (this build; no video yet).
All finals: repo artifacts/ + cloud /artifacts. Engine stories: 02_aot_part01, 03_aot_part02,
04_aot_part03, 05_aot_part04, 06_aot_part05, 07_aot_part06 in bdarija-kit/code/src/videos/.

NEXT STEP (Part 07 video): build story 08_aot_part07 by copying 07_aot_part06.
Blockers/decisions: (1) marco_bott_cadet.png MISSING everywhere — acquire a verified Marco
cadet reference before his intro shot (37.5s in VO) or shoot him conservatively/group-only;
candidates in Attack_on_Titan_Part_07/references/reference_sources.txt. (2) training forest
reference missing (only if a shot needs it). (3) VO exists: voiceover_part_07.wav 117.55s
(gate PASSED, no waiver). Ranking board graphic exists (objects/graduation_ranking_board_reference.png);
show ranks ONLY in spoken order: 1 Mikasa, 2 Reiner, 3 Bertholdt, 4 Annie, 5 Eren, 6 Jean,
7 Marco, 8 Connie, 9 Sasha, 10 Krista Lenz (=Historia). Armin/Ymir NOT top-10.

WORKFLOW (every part): extract+hash+inspect -> ffprobe VO first (duration decision) ->
ASR windows -> timeline gen (script wording) -> copy previous story folder -> patch cast in
BOTH char folders -> stage (far-side watchers) -> takes (T() tokens grep-checked) -> gates ->
stills -> COMMIT+PUSH -> fast-post preview render (background, monitor) -> probe/QC sheet ->
publish repo artifacts/ + /artifacts -> update memory (this file, tracker, changelog, lessons).
Cloud render ~0.7-1.0 s/frame (2 cores); final 1080/4K renders on user's machine
(render.command / Video4K comp). Sandbox resets wipe uncommitted work — commit early, always.
Bot may auto-commit node_modules causing push HTTP 413: reset to last clean commit, re-add
only deliverables, fast-forward push (see production_knowledge/ERRORS_AND_SOLUTIONS.md).
Mix: voice 100%, music 0.12-0.15, SFX ≤0.08 each. Language: Moroccan Darija only for story text.
