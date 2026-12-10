# ANIMATION WORKFLOW (Bdarija kit engine — supersedes generic stickman notes for AoT)

Pipeline: bdarija-kit/code (Remotion + @react-three/fiber + Three.js + TS).
Story folders: src/videos/<NN_id>/ {timeline,stage,takes,set,look,solids}.ts(x), selected by VIDEO env.
- Cast: add Who id + LOOKS + SHAPES in src/engine/chars/charparts.ts AND chars_full/charparts.ts
  (Full light swaps folder). Accessories (e.g. scarf) drawn in bodyTex via Look fields.
- Stage: PersonP[] per shot (who,p(V3),act,expr,gaze,sit,ry,turn...) — design lanes/sight-lines
  against solids map BEFORE writing; watchers far-side from camera azimuth.
- Takes: K() keys (subject,size,az,el,fov,push,move...) in takes.ts, solved by engine/camera.
  T(shot,word) must match generated WORDS tokens exactly (beware و/ف prefixes).
- Set: set.tsx primitives + procedural canvas textures (engine/look/draw.ts). Reuse previous
  story's set across parts; patch AUDIO per part. Camera-subject props excluded from solids.
- Timeline: generated identity-warp timeline.ts from real VO (ASR windows + script wording).
- Checks: gates.ts (hard) -> stills sheet -> fix top defects -> fast-post preview render
  (--props exp="noink+nolens+nobloom+nonoise+ao=0+nograde+notone+nocolour", ~0.7-1.0 s/frame 2-core)
  -> probe/loudness/QC sheet -> publish artifacts/ (repo + cloud) -> update memory.
Full detail: production_knowledge/3D_ANIMATION_WORKFLOW.md + VIDEO_PRODUCTION_PIPELINE.md (in repo).
Stickman kit note: the Bdarija kit's legacy 1930s white-ball cast is a technical demo ONLY;
never substitute it for a project's supplied character references.
