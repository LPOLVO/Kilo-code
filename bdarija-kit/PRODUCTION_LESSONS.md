# Production Lessons — What About Bdarija kit (learned on AoT Part 01, applied from Part 02 on)

Read this before building the next part. Every rule below cost a failed gate or a bad frame in Part 01.

## Camera & framing (the #1 time sink in Part 01)
1. Never frame a huge environment prop with EWS + big half-extents. Use `WS`, prop half-extents
   ≤ [5, 5, 2], and `sy: 0.3–0.35` to lift the framing rect (single-subject big rects sit low in frame).
   Symptom of getting it wrong: `CROP prop centre out` for the whole take.
2. Keep camera↔subject distance ≤ ~20 m. The day fog (`LOOK_FOG`) washes everything blue-white
   beyond ~30 m (Part 01 frames at 40 m+ were unusable).
3. Walls/gates/titans that ARE camera subjects must NOT be in `solids.ts`
   (self-occlusion `OCCL prop behind wall…`). Houses/furniture are the logic solids.
4. Verify with stills (3 frames per problem shot) BEFORE iterating gates — the still shows the
   fault in seconds; the checker only names it.
5. People shots: FS/MS on people, not props. Tiny people = wasted shot. Crowd shots need
   ≥10 people, spacing ≥0.9 m, varied drift paths (sinusoidal walk drift in stage), `basket: true` for refugees.
   Watch for foreground extras crossing CU subjects (FGBLOCK) — keep CU sight-lines clear of other people.

## Signs & Arabic text
6. Canvas `drawSign` renders Arabic RTL correctly (verified: «سور ماريا»). Position signs near the
   camera subject centre (±5 m) or they crop at the frame edge — check every sign in a still.
7. Engine captions use Archivo Black → add `Cairo, "Noto Naskh Arabic"` fallback in Video.tsx
   (done in Part 01) and install a Noto Arabic font on the render machine or captions become tofu.

## Titan / creature builds (set.tsx primitives)
8. Anatomy layers sell it: pectorals, abs rows, trapezius, pale head with dark eyes + white teeth/jaw
   placed FORWARD (z+) and below the eye line — a traps sphere once hid the teeth completely.
9. Rise reveals: offset the group so head/shoulders clear the wall top (wall 13 m + parapet 1 m);
   scale 1.2× helps. Steam: opacity ≤0.10, spheres BEHIND the body (z−), never in front of the face.
10. Dust/debris: soft sprite planes (radial-gradient canvas texture, opacity ≤0.15). Solid translucent
    spheres read as glowing eggs (Part 01 breach frame) — avoid.
11. Two titans must read differently at a glance: Colossal = red muscle, bald pale head, no skin;
    Armored = pale gold plate segments over red muscle, white hair, fierce face. Different materials,
    different silhouettes, different gates. Never swap their actions.

## Characters (engine adaptation)
12. New cast = add to `Who` union + `LOOKS` + `SHAPES` in BOTH `chars/` and `chars_full/`
    (Full light swaps the folder). Child scale 0.66–0.72, headK up for kids.
13. Accessories via bodyTex: Mikasa's scarf = neck band + hanging tail drawn in `bodyTex` when
    `Look.scarf` is set (works front/side/back — band only from back).
14. Carrying pose: no carry act exists — stage carried kids offset in front of the carrier's torso
    with `sit: true` (also exempts the FLOOR gate for the deliberate +y offset), `slump` act.
    Verify in still; don't hide the kids inside the carrier.

## Timeline & audio (do this FIRST, it decides everything)
15. Probe audio before anything: `ffprobe` duration/codec of BOTH files. Voiceover <90 s =
    STOP and report (kit gate `DURATION`), unless the user explicitly waives it (then add a
    `GATE_WAIVERS` entry with the reason — Part 01 did this for 72.28 s; Part 02 is 95.48 s, no waiver).
16. Sentence windows = ASR (Whisper small, ar) segment boundaries cross-checked with
    `silencedetect`. Identity warp (`WARP [[0,0],[end,end]]`), distribute the SCRIPT's words evenly
    per sentence, CAPS chunks ≤4 words. ASR Darija spelling is phonetic noise — never copy it into captions.
    T() word lookups: use the exact script token incl. prefixes (وكارلا not كارلا, بالأمان not الأمان).
17. Mix defaults baked into the story `set.tsx` AUDIO: voice 1.0, music 0.12–0.15 (gate allows ≤0.15),
    SFX ≤0.08 each (gate hard-caps). ElevenLabs voices measure ≈−23 LUFS — that's fine, play at 100%.
18. Filename lies are common: `voiceover_part_02.wav.mp3` is really MP3; check with ffprobe, not extension.

## SFX synthesis (all generated, no external files)
19. numpy recipes that worked: wind = FFT-lowpassed noise + slow LFO + baked envelope;
    riser = sine sweep 28→72 Hz + noise swell with a hard drop at impact;
    gate impact = sub sine pitch-drop + noise burst + crack spikes + debris tail;
    whoosh = chunked-FFT band sweep; chaos = filtered noise + random footstep thuds + 44 Hz rumble;
    titan footsteps = repeated low sine thumps (55→30 Hz) in a heavy 2-beat pattern;
    crowd murmur = filtered noise + slow swells (no voices).
    Normalize peaks, then set volume ≤0.08 in `AUDIO.sfx` with exact `at` timestamps from the timeline.

## Assets & verification
20. Hash-compare (`md5sum`) every repeat file against the previous part before re-reading images;
    visually inspect only NEW images, but report every filename/content mismatch
    (Part 02: `ruined_home.png` is a peaceful village, `damaged_streets.png` is a poster with TEEN Eren,
    `shiganshina_damaged.png` is a B&W manga panel; expected-but-missing: wooden_carts, stone_debris,
    marketplace_props, refugee_bags, evacuation_boats, dust_reference).
21. Read BOTH txt files completely (script + prompt storyboard) before staging. Prompt shot list wins
    for staging; master instructions win on conflicts (duration, chronology, gates).

## Render economics (plan around this)
22. Measured on 2-core cloud: Preview 540×960 ≈1.4 s/frame → a 95 s part ≈ 2865 frames ≈ 65 min.
    Video 1080×1920 ≈4× that. 4K ≈16×. The kit says render on YOUR machine.
    Workflow: gates + stills first (minutes), launch Preview render in background EARLY,
    deliver Preview + full project; final 1080/4K via `render.command`/`Video4K` composition locally.
    Time a 60-frame chunk before committing to a full render.
23. Persist at every milestone: commit source + assets + final mp4 to the session branch and push.
    Sandboxes reset between turns and wipe uncommitted shell-generated files (lost Part 02's whole
    first build this way — always commit BEFORE rendering, not after).

## Speed checklist for the next part (target: 2 parts in 2h, then 2 in 1h)
- [ ] Copy previous story folder (`02_aot_part01` → `03_aot_part02`), don't rebuild the engine side.
- [ ] ffprobe both audios → duration decision (gate) in the first 5 minutes.
- [ ] ASR + silences → timeline.ts generator (script sentences, identity warp).
- [ ] Reuse SFX wavs from `aot-part01/work/sfx/`; synth only what's new (footsteps, 2nd impact).
- [ ] Gates early (skeleton stage/takes), then stills sheet, fix top-3 visual defects only.
- [ ] Launch Preview render in background while writing the manifest; commit+push before delivering.

## Delivery to the repository (user rule, from Part 02 on)
24. Every time a video finishes: copy the final MP4 + QC sheet into the repo-root `artifacts/`
    folder (clear names: `AoT_PartNN_FINAL.mp4`), copy them to cloud `/artifacts/` too,
    commit + push to the session branch (`kilo/bold-hash-ohp`), and give the user the
    GitHub blob path. The cloud `/artifacts` alone is wiped by sandbox resets — the git
    copy is the durable one. Keep `artifacts/README.md` updated with the new entry.

## Part 03 additions (cadets, camp, training)
25. Age transition without morphing: stage BOTH casts at identical positions and swap the
    `who` at the transition second inside one staging beat (child trio → cadet trio at 53.54s);
    camera keys name both casts. Reads as a clean time-cut, no face morphing.
26. Cadet uniform from one reference: add generic `cadet` look + per-hero variants
    (eren2/mikasa2/armin2) to BOTH char folders; tan cropped jacket = `vest` outfit
    (main tan, second cream shirt, pants off-white), Mikasa keeps `scarf`. Background
    trainees reuse the generic `cadet` look — never the 1930s cast in uniform scenes.
27. Walking-lane corridors: when a crowd/trio walks between tents/buildings, keep the lane
    ≥1.6 m wide in BOTH `stage.ts` paths and `solids.ts`, and raise camera elevation
    (el 30–44) so sight-lines clear 2.6 m tent solids (OCCL behind tent). Verify with stills.
28. Hash the WHOLE package first (`md5sum` all images): Part 03 had 5 duplicate groups
    (same image under 3–5 filenames incl. objects). Report them; build only from the
    unique images and note mislabels (modern steel obstacle tower ≠ AoT wooden rig).
29. Fast-post render time scales with people count + sprites, not just frames:
    Part 03 (3084f, crowds+tents+rig) ≈ 52 min vs Part 02 ≈ 35 min on 2 cores.
    Budget ≈1.0 s/frame worst case; launch the render as soon as gates pass.
