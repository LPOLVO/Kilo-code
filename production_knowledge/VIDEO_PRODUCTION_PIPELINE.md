# Video Production Pipeline (ZIP -> published video)

1. Extract ZIP to aot-partNN/; inventory; md5sum all images (dup groups + vs previous parts);
   visually inspect every NEW/unique image (read tool renders images to the model).
2. Read BOTH txts completely (script verbatim + prompt storyboard). Note filename mismatches.
3. Probe audio FIRST: ffprobe duration/codec both files; loudnorm + silencedetect on voiceover;
   if VO <90s STOP and report (user waiver with recorded reason, or re-record). Never pad/cut.
4. ASR (faster-whisper small, ar, word timestamps) -> sentence windows; cross-check silences;
   compare vs script (report differences; captions always use SCRIPT wording).
5. Write ASSET_MANIFEST.md (inventory, ID table, audio facts, missing files, timeline map).
6. Build story: copy previous story folder; patch engine cast (both char folders); write
   timeline.ts (generator), stage.ts (lanes/sight-lines designed against solids map),
   takes.ts (WS/MS/CU on people, ≤20m, sy lift, T() exact tokens), set.tsx, look.ts, solids.ts.
7. Public audio: public/<story>/voiceover.mp3 + background_music_part_NN.mp3 + sfx/*.wav;
   set.tsx AUDIO: voice, bedVolume 0.12-0.15, sfx entries ≤0.08 at exact timestamps.
8. Generate SFX with numpy (recipes in REUSABLE_TEMPLATES.md). Never leave SFX to chance files.
9. Gates: npx tsx gates.ts -> fix hard fails (loop: read FAIL lines, patch, rerun).
10. Stills QC: render stills at each shot's midpoint (Preview comp), sheet via ffmpeg hstack,
    view sheet, fix top defects (crop/framing/occlusion), rerun gates after camera changes.
11. COMMIT + PUSH skeleton+assets (sandbox resets wipe uncommitted work — non-negotiable).
12. Render Preview fast: REMOTION_LOOK=lite, --props exp="noink+nolens+nobloom+nonoise+ao=0+nograde+notone+nocolour"
    (≈0.7-1.0 s/frame on 2 cores). Launch in BACKGROUND early; ~30-55 min for 90-105s parts.
    Final 1080/4K render happens on the user's machine via render.command / Video4K composition.
13. QC the rendered MP4 (ffprobe + loudnorm + frame sheet incl. every shot).
14. Publish: copy MP4+QC sheet to /artifacts/ AND repo artifacts/ (clear names), commit+push,
    update artifacts/README.md, give GitHub blob links.
15. Update knowledge base (LEARNING_LOG, ERRORS_AND_SOLUTIONS if new fix verified,
    PERFORMANCE_AND_SPEED_LOG actual times, PART_NN_LESSONS_LEARNED.md).
