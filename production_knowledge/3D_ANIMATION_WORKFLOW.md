# 3D Animation Workflow (actual method — Bdarija kit engine)

Engine: Remotion + @react-three/fiber + Three.js, TypeScript. Entry: bdarija-kit/code.
- Story folder: src/videos/<NN_id>/ {timeline, stage, takes, set, look, solids, tsconfig}.ts(x)
  Selected by env VIDEO=<NN_id>; @story alias points there (remotion.config.ts).
- Characters: engine/chars/rig.tsx renders PersonP (who, p, act, expr, gaze, sit...) posed from
  charparts.ts Canvas2D textures (LOOKS/SHAPES). Acts: idle/walk/talk/push/point/present/pull/slump...
  Expressions: neutral/happy/worried/surprised/sad/angry... Custom cast = add Who id + LOOKS + SHAPES
  in BOTH chars/ and chars_full/ (Full light swaps folders via webpack). Accessories: Look.scarf (Mikasa).
- Sets: story set.tsx exports SetBefore (behind characters) with three.js primitives + procedural
  CanvasTextures (drawBrick/drawWood/drawSidewalk/drawSign from engine/look/draw.ts).
  Signs with Arabic render RTL iff font loaded (Cairo/Noto Naskh on system + fallback in Video.tsx captions).
- Camera: takes.ts TAKES of K() keys (subject,size,az,el,fov,push,move...) solved by engine/camera.
  Continuous takes travel subject->subject on narration words (T() lookups). KICKS for impacts.
- Timeline: timeline.ts GENERATED from real voiceover: WORDS [word,start,end] (script wording),
  CAPS chunks ≤4 words for engine captions, SHOT_START/SHOT_REAL, identity WARP [[0,0],[end,end]].
  OLD_TOTAL = ceil(VOICE_END*30). clock.ts derives real->old frame mapping.
- Lighting: look.ts TOD day/golden + MOOD(t) 0..1 night blend; engine Lite (premium light+grade)
  vs Full (chars_full face shading) via REMOTION_LOOK. Fast render trick (see pipeline).
- Gates: src/engine/check/gates.ts (LOGIC/FLOOR/CAMIN/CAMFACE/CROP/OCCL/FGBLOCK/AUDIO/DURATION hard;
  EDGE etc warnings). Waivers only with user-accepted reason recorded in solids.ts GATE_WAIVERS.
- Titans/creatures: primitive-built in set.tsx (capsule limbs, plate boxes/spheres, bone head,
  teeth boxes forward). Steam = transparent spheres BEHIND body opacity ≤0.10. Dust = sprites.
- Crowds: PersonP rows with sinusoidal drift or run() lerps; spacing ≥0.9m; basket:true for refugees.
