# PROJECT INDEX — where everything lives (repo LPOLVO/Kilo-code, branch kilo/bold-hash-ohp)

- artifacts/                Finished videos (AoT_Part01..06_FINAL.mp4) + QC sheets + Part 06/07 asset ZIPs. INDEX: artifacts/README.md
- Attack_on_Titan_Part_06/  Part 06 asset package source folder (zip in artifacts/)
- Attack_on_Titan_Part_07/  Part 07 asset package source folder (zip in artifacts/)
- aot-part01/ .. aot-part05/  Per-part source zips extracted, manifests, transcripts, work files
- bdarija-kit/              The kit: SKILL.md, references/01-09, code/ (Remotion engine),
                            PRODUCTION_LESSONS.md, code/src/videos/02..07_aot_partNN stories,
                            code/public/aot-partNN/ (VO+music+SFX), code/out/ renders
- production/               Part 05 production reports (part_05_*.txt)
- production_knowledge/     Cross-part knowledge: LEARNING_LOG, WORKFLOW, PIPELINE, ERRORS,
                            PERFORMANCE, REUSABLE_TEMPLATES, ENVIRONMENT_BIBLE, PART_04/05_LESSONS
- PROJECT_MEMORY/           THIS permanent memory (model-independent). Start: MODEL_HANDOFF.md
- PROJECT_MEMORY/PROJECTS/attack_on_titan/  AoT series bible (brief, story, episodes, cast, env, assets)

Key commands (in bdarija-kit/code):
  gates:  VIDEO=<story> npx tsx --tsconfig src/videos/<story>/tsconfig.json src/engine/check/gates.ts
  still:  VIDEO=<story> npx remotion still src/index.ts Preview out/x.png --frame=N
  fast preview render: VIDEO=<story> REMOTION_LOOK=lite npx remotion render src/index.ts Preview out/<story>_lite_preview.mp4 --codec h264 --concurrency=2 --props='{"exp":"noink+nolens+nobloom+nonoise+ao=0+nograde+notone+nocolour"}'
  final (user machine): render.command pick story, or Video (1080x1920) / Video4K (2160x3840) comps.
Prereqs on fresh sandbox: apt ffmpeg+chromium libs (libnspr4 libnss3 libgbm1 ...), python3,
Cairo/Noto fonts, npm install in bdarija-kit/code. Details: production_knowledge/VIDEO_PRODUCTION_PIPELINE.md.
