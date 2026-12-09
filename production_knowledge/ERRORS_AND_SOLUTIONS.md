# Errors and Verified Solutions (only fixes actually tested in a render/gate run)

| Error | Cause | Verified solution |
|---|---|---|
| CROP prop centre out (whole take) | EWS on huge prop boxes (half-extent ≥10m) | WS/MS, half-extents ≤[5,6,2], sy 0.3 lift |
| Washed-out blue frames | camera-subject >25-30m into day fog | keep ≤20m; closer sizes |
| OCCL prop behind <itself> | camera-subject walls listed in solids | subjects never in solids.ts |
| FLOOR floating (carried kids) | y offset without exemption | sit:true + y+0.34 (checker exempts sit) |
| FGBLOCK/OCCL passing people | extras crossing CU sight-lines | clear the cone in stage design; move/idle blockers |
| PP person-person collisions | overlapping walk lanes/speeds | lane spacing ≥0.9m, stagger delays, shorten dist |
| T() word not in shot (runtime throw) | lookup token ≠ script token (prefixes) | copy exact script token (وكارلا, بالأمان, الثلاثية) |
| Double-comma TS error after cast patch | patch script kept trailing comma + added one | regex \\},,(\\n) -> },\\n in both charparts files |
| TypeError SHOT_REAL undefined (still) | stale webpack bundle cache after folder copy | rm -rf node_modules/.cache, retry |
| Module not found three / tsx | sandbox reset wiped node_modules | npm install before gates/render every session |
| Chrome libnspr4.so missing | fresh sandbox lacks Chromium libs | apt install libnspr4 libnss3 libgbm1 ... (list in pipeline) |
| Push HTTP 413 | bot auto-committed node_modules (20k files) into pack | reset to last clean commit, recommit only artifacts, fast-forward push |
| Render killed by sandbox reset | uncommitted out/ wiped between turns | commit before render; relaunch from git; publish finals to repo artifacts/ |
| Titan teeth hidden | trapezius sphere in front of jaw | traps behind (z-), teeth/jaw forward (+z) below eyes |
| Dust reads as glowing eggs | solid translucent spheres | radial-gradient sprite planes, opacity ≤0.15 |
| Arabic sign cropped | sign placed >5m from subject centre | position signs near framed subject (verify in still) |
| Caption font tofu | Archivo Black has no Arabic | add Cairo/Noto Naskh fallback in Video.tsx + system font |
| T() word not in shot (فالمعدات) | script token carries prefix ف | use exact WORDS token byte-for-byte |
| Watcher blocks subject on west-az cameras | non-subject west of subject, camera west | park non-subjects on far side of subject from camera |
| Push HTTP 413 | bot committed node_modules (20k files) | reset to last clean commit, re-add only artifacts, fast-forward push |
