# MASTER PRODUCTION RULES (universal, model-independent)

Source of truth for every future session/model. Read this + MODEL_HANDOFF.md first.

1. INSPECT BEFORE BUILDING. Extract every ZIP, inventory, md5-hash duplicates, visually open
   new/unique images, read scripts+prompts in full. Never trust filenames.
2. VOICEOVER IS THE MASTER CLOCK. Probe duration with ffprobe on arrival. Build timeline from
   REAL audio (ASR windows + silencedetect). Captions use SCRIPT wording, never ASR spelling.
3. DURATION GATE: narration <90s = STOP, report exact duration, ask user. Waiver only explicit,
   recorded in solids.ts GATE_WAIVERS with reason. Never pad silence / cut words / invent narration.
   Precedents: P01 72.28s waived, P04 86.28s waived, P05 79.96s waived; P02/P03/P06/P07 passed clean.
4. CHARACTER LOCK: engine looks per character id, identical in chars/ + chars_full/. No redesigns
   between shots/parts. Child vs cadet versions never mixed in one timeline segment.
5. CAMERA: WS/MS/CU on people (props via small boxes ≤[5,6,2], sy lift), ≤20m to subject (fog),
   watchers on FAR side of subject from camera. Verify with stills before gates iteration.
6. GATES ARE HARD: LOGIC/FLOOR/CAMIN/CAMFACE/CROP/OCCL/FGBLOCK/AUDIO/DURATION must pass (or be
   explicitly waived with user-accepted reason). No render on FAIL. Stills QC after gates.
7. AUDIO MIX: voice 100% · music 0.12-0.15 (gate cap 0.15) · each SFX ≤0.08 at exact narrative beat.
   All SFX generated procedurally (numpy) or supplied-verified; label reused SFX honestly.
8. COMMIT BEFORE RENDER. Sandboxes reset and wipe uncommitted work (lost renders Parts 03-05).
   Commit+push story+assets before any long render; commit finals immediately after.
9. PUBLISH TO REPO artifacts/: every finished video + QC sheet copied to artifacts/ in repo
   (clear names), committed+pushed to session branch, plus cloud /artifacts copy. Update
   artifacts/README.md index. Watch for bot node_modules commits (see ERRORS_AND_SOLUTIONS).
10. HONESTY: never claim a check/render/model exists unless verified by file/probe/log.
    Report missing assets by exact filename. Distinguish completed / partial / pending / blocked.
11. LANGUAGE: story/narration/captions in authentic Moroccan Darija (Arabic script, RTL);
    English only for technical/production text. No MSA, no invented dialogue.
12. UPDATE MEMORY AFTER EVERY PART: EPISODE_TRACKER, CHANGELOG, MODEL_HANDOFF, knowledge logs.
