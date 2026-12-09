# Reusable Templates (verified in Parts 01-03 renders)

## Story scaffold
cp -a src/videos/<prev> src/videos/<NN_next>; regenerate timeline.ts; rewrite stage/takes/set/look/solids.
Engine cast additions: patch Who+LOOKS+SHAPES in chars/ AND chars_full/ (see LESSONS 12).

## Timeline generator (identity warp)
Sentence windows from ASR+silencedetect -> distribute SCRIPT words evenly per sentence ->
WORDS/CAPS(≤4)/SHOT_START(f*30)/SHOT_REAL/WARP [[0,0],[end,end]]/OLD_TOTAL=ceil(end*30).

## Camera presets (vertical 540x960 preview coords, same in 1080)
- Environment establish: prop WS az±12 el14-20 fov42-44 sy0.3 push1.08, prop box ≤[5,6,2]
- People MS: subjects[] MS az±14 el10-12 push1.05; CU: single MS/CU az0-8 el6-8 push1.06
- Walking wide between obstacles: el30-44 high-angle (clears 2.6m solids)
- Impact: KICKS[{t,a:0.5,z:0.85}] + FLASHES a0.3 at strike second (Part01/02 breaches)

## Lighting
look.ts: TOD day; MOOD(t): aftermath 0.2 / camp 0.12-0.28 / training 0 / cliff ramp to 0.6.
Lite tier default; Full only if user asks (2x render cost).

## SFX recipes (numpy, 48kHz mono wav, normalize peaks, AUDIO volume ≤0.08)
- wind: FFT-lowpass noise (420Hz+140Hz layers) * LFO * baked envelope, 72s+
- riser: sine sweep 28->72Hz (exp) + noise swell, hard drop last 0.18s
- impact: sub sine pitch-drop 64->26Hz exp + noise burst + crack spikes + debris tail
- whoosh: chunked FFT lowpass sweep 300->2700Hz, sin^1.5 envelope, 0.5s
- titan steps: 55->30Hz sine thumps exp decay, 2-beat pattern 8 steps/12s
- chaos bed: filtered noise + 46 random footstep thuds + 44Hz rumble
- crowd murmur: lowpass noise 800/250Hz + slow swell (no voices)
- training wood: wood knocks (180->480Hz chirp bursts) + rope creak chirps 900->400Hz
- soft accent: 196/294/392Hz sines sin^2 envelope 1.1s (transitions/cliffhanger)

## Mix defaults (set.tsx AUDIO)
voice 1.0 (files measure ≈-23 LUFS, fine) · bed 0.12 (gate ≤0.15; user range 10-15%) · sfx 0.05-0.08 each.

## Publish checklist
cp final.mp4 + QC sheet -> /artifacts/ AND repo artifacts/ (AoT_PartNN_FINAL.mp4);
update artifacts/README.md table+link; commit+push session branch; verify ls-remote head.

## Render commands
Fast preview (cloud): VIDEO=<id> REMOTION_LOOK=lite npx remotion render src/index.ts Preview
  out/<id>_lite_preview.mp4 --codec h264 --concurrency=2 --props='{"exp":"noink+nolens+nobloom+nonoise+ao=0+nograde+notone+nocolour"}'
Final (user machine): VIDEO=<id> npx remotion render src/index.ts Video out/... (1080) or Video4K (2160x3840).
