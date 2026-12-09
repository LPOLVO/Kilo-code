# Attack on Titan — Part 01 — Asset Manifest & Production Plan

Verified by extraction, visual inspection of every PNG, full read of both .txt
files, ffprobe/loudnorm/silencedetect on both audio files, and ASR
(faster-whisper small, ar) alignment of the recording against the script.
Date: 2026-12-08 (sandbox clock).

## 1. Inventory — 22 files, all readable, none corrupted

Structure: `Attack_on_Titan_Part_01/{audio,characters,environments,objects}` + 2 txt.

### Characters (6 PNG — 4 expected + 2 extra)
| File | Size px | Actually contains | Identity verified? | Intended use | Quality / problems |
|---|---|---|---|---|---|
| `characters/eren_child.png` | 675×1200 | Child boy, front full-body, waving; short dark hair, teal eyes; brown jacket over olive tunic, dark cropped trousers, brown boots; cobbled street bg | YES — child Eren | Shot 08 intro (close-up crop) | Good. Front view only — no side/back sheet |
| `characters/mikasa_child.png` | 647×955 | Child girl, front 3/4, long black hair, dark eyes, **dark-red scarf present**, beige coat over white dress, carrying wooden frame | YES — child Mikasa, red scarf confirmed | Shot 08 intro | Good. Front only; scarf reads dark burgundy in this light |
| `characters/armin_child.png` | 563×775 | Child boy, front full-body on white; blond bowl/bob hair, blue eyes; grey long coat, cream shirt, suspenders, tan trousers | YES — child Armin | Shot 08 intro | Good but lowest res (563px wide). Front only |
| `characters/colossal_titan.png` | 563×775 | Skinless red-muscle Titan, front full-body on white; bald pale head, exposed teeth/eyes, full anatomy | YES — Colossal Titan authoritative ref | Shots 02/05/06 scale + anatomy | Good. Front only; lowish res for 1080×1920 hero shots |
| `characters/carla_yeager.png` | 736×1012 | Adult woman, long dark hair, cream blouse, white apron, maroon skirt | YES — Carla Yeager (plausible) | NOT in Part 01 prompt shots — reserve future parts | Good. Extra file, not in master expected list |
| `characters/hannes.png` | 736×1012 | Adult blond man in brown jacket + ODM gear, waving, game-art style | YES — Hannes (plausible), adult soldier | NOT in Part 01 prompt shots — reserve | Style differs from anime refs (game illustration) |

Character Identification Report:
| Reference | Identity | Version | Verified |
|---|---|---|---|
| eren_child.png | Eren Yeager | Child | Yes |
| mikasa_child.png | Mikasa Ackerman | Child (red scarf present) | Yes |
| armin_child.png | Armin Arlert | Child | Yes |
| colossal_titan.png | Colossal Titan | Titan ref | Yes |

Missing: side / rear / 3-4 turnaround sheets for all characters (only front views supplied).

### Environments (8 PNG)
| File | Size px | Actually contains | Intended use | Quality / problems |
|---|---|---|---|---|
| `environments/three_walls_map.png` | 736×1309 | 3 concentric stone walls, labels WALL SINA (inner) / WALL ROSE / WALL MARIA (outer), red Titan silhouettes outside | Shot 03 (excellent, vertical native) | Good |
| `environments/wall_maria.png` | 500×817 | Tall reddish wall with top cannons + gate building, town below | Shot 01/03 Maria | Low res (500px). Faint watermark text mid-right ("...wordpress.com") — crop/avoid |
| `environments/wall_rose.png` | 1529×860 | Aerial walled oval district with canal; burned-in Japanese caption トロスト区 = "Trost District" | Shot 03 Rose (district inside Rose) | Misleading caption burned in — needs crop/cover. Landscape |
| `environments/wall_sina.png` | 1280×720 | Elegant domed city before a wall; burned-in Japanese ウォール・シーナ 東城壁都市 = "Wall Sina, Eastern Wall City" | Shot 03 Sina | Caption burned in at bottom-centre — crop or cover |
| `environments/shiganshina.png` | 736×1309 | **Same Trost aerial as wall_rose.png, rotated 90°** (aHash identical after rot90). Caption トロスト区 sideways | Claimed Shiganshina — NOT usable as-is | **Duplicate/mislabeled.** Do not use as Shiganshina establishing shot without cover/crop; better: use streets/rooftops for Shiganshina |
| `environments/outer_gate.png` | 973×738 | Wall gate between stone houses; egg-shaped glowing BREACH hole in gate door, rubble foreground | Shot 01/06 outer gate | Gate shown already breached — for "before" beat use crop top / treat as after-state |
| `environments/shiganshina_streets.png` | 1280×720 | High-angle half-timbered red-tile roofs, narrow street, people + horses, gate arch top-centre | Shot 04 life inside | Good; small "MBS" watermark top-right corner |
| `environments/colossal_titan_reveal.png` | 1529×860 | Back view of red Colossal Titan torso/head over wall, steam | Shot 05 reveal | Head largely hidden in steam (by design); strong scale read |

### Objects (5 PNG)
| File | Size px | Actually contains | Intended use | Quality / problems |
|---|---|---|---|---|
| `objects/rooftops.png` | 1529×860 | Golden-hour half-timbered rooftops, wall silhouette behind, smoke columns | Shot 04 rooftops / atmosphere | Good |
| `objects/marketplace.png` | 794×476 | Fish-market stall, crowd under wooden frame, lantern | Shot 04 marketplace | "ANIME" watermark top-left (cropped). Low res |
| `objects/city_props.png` | 1376×860 | High-angle market street: stalls, horse cart, crowd — actually a market scene, not prop close-ups | Shot 04 aerial market | Good; filename-content mismatch (minor) |
| `objects/titan_scale_reference.png` | 964×602 | Colossal Titan (back, glowing) emerging in steam/fire over rooftops, wall left | Shots 05/06 scale | Good |
| `objects/dust_debris_reference.png` | 1290×860 | Sepia painted fleeing civilians + helmeted soldiers, castle on hill before wall | Mood only for chaos/dust | **Style mismatch** (painterly sepia) + modern steel helmets anachronistic for AoT Garrison. Use as mood ref only, not as shot source |

### Audio (2 files)
| File | Format | Duration | Loudness | Notes |
|---|---|---|---|---|
| `audio/voiceover.mp3` (master says .wav) | MP3 44.1kHz mono 128kbps | **72.28 s** | Integrated −22.77 LUFS, TP −2.02 dBTP, mean −23.0 dB, max −2.0 dB | Quieter than music by ~11 LU — needs gain up when mixed. No clipping |
| `audio/background_music.mp3` | MP3 48kHz stereo + embedded cover | **380.06 s** (6:20) | Integrated −11.86 LUFS, TP **+1.74 dBTP** (hot), mean −13.5 dB | At 10–15% (−16.5 to −20 dB) TP problem disappears. Only first ~72s (+fade) needed |

Silences in voiceover (>-40 dB, >0.35 s): 5.53–6.06, 9.10–9.45, 36.31–36.92,
37.90–38.27, 38.99–39.48, 50.78–51.14, 64.05–64.51, 67.19–67.55, 70.20–70.82.
The [short pause] beats land at ~36.3s and ~70.2s as tagged in script.

### Texts (2 files — both read completely)
- `video soundover text part 1.txt` (27 lines, 1.9 KB): 9 Darija narration units
  with tags [dramatic] ×2, [serious], [short pause] ×2, [whispering].
- `video prompt part 1.txt` (1031 lines, 28.7 KB): 9-shot storyboard,
  camera/text/audio/QC rules, §11.1 mandatory cinematic SFX design.

## 2. Script vs recording comparison (ASR alignment)
ASR (Whisper-small, ar) segment order matches the script 1:1 — every script
sentence is present, no sentence missing, no extra narration detected.
Darija/ASR spelling noise in the transcript (e.g. فثواني → "فتواني") is ASR
error, not evidence of different wording. Exact word-level differences
**cannot** be certified from ASR alone; the recording follows the script's
sentence order, pauses ([short pause] at ~36.3s/70.2s) and whisper ending.

## 3. Actual timeline (voiceover is master — prompt estimates ≠ actual)
| Shot | Prompt est. | Actual (from silences/ASR) | Narration beat |
|---|---|---|---|
| 01 Impossible wall | 0–8 | **0.00–9.08** | Hook: Shiganshina + wall not enough |
| 02 The Titans | 8–19 | **9.08–15.78** | 100 years ago, danger |
| 03 Three walls | 19–31 | **15.78–28.36** | Maria/Rose/Sina + defence line; overlays سور ماريا / روز / سينا |
| 04 Life inside | 31–43 | **28.36–36.30** | Adapted, felt safe |
| turn | — | 36.30–39.48 | [short pause] "ولكن فواحد النهار كلشي تبدّل…" |
| 05 Colossal appears | 43–54 | **39.48–44.44** | Titan taller than the wall |
| 06 Outer gate destroyed | 54–66 | **44.44–50.96** | Strike on OUTER gate of Maria, path opened |
| 07 Chaos | 66–77 | **50.96–56.40** | Panic, people seek escape |
| 08 Three characters | 77–86 | **56.40–64.51** | Eren / Mikasa / Armin introductions |
| 09 Cliffhanger | 86–90 | **64.51–72.28** | [whispering] question + يتبع فالجزء الثاني |

## 4. Discrepancies & blockers (must be resolved/decided before final render)
1. **Duration 72.28s < 90s hard minimum** (kit gate, SKILL.md) and < 75s lower
   bound in the prompt's §1 (75–90s). The prompt also says "do not force 90s,
   build around actual" — conflicting instructions. Needs explicit user waiver
   or a longer re-record. Never pad silence / loop to fake it.
2. **Filename mismatches**: prompt §3 lists `eren.png/mikasa.png/armin.png/
   three_walls.png/city_civilians.png/titan_wall_scene.png/armored_titan.png/
   voiceover.wav` — none of those exact names are in the ZIP (actual:
   `*_child.png`, `three_walls_map.png`, `marketplace+city_props`,
   `colossal_titan_reveal.png`, `voiceover.mp3`). Armored Titan absent = correct.
3. **No SFX files in ZIP.** Prompt §11.1 mandates full cinematic SFX.
   User confirmed 2026-12-08: "Sfx من عندك" — SFX will be generated
   procedurally (wind, rumble, riser, gate impact, debris, crowd) and mixed
   at ~8%, music at 10–15% (user range), voice 100%.
4. **No side/rear/¾ turnaround sheets** — only front views. Prompt §4 wants
   them; for Part 01 shots 08 close-ups front views suffice, rear views of
   children are not required by the storyboard.
5. **`shiganshina.png` is a rotated duplicate of `wall_rose.png` (Trost)** —
   do not use as Shiganshina aerial. Use `shiganshina_streets.png` +
   `rooftops.png` + `outer_gate.png` for Shiganshina.
6. **Burned-in Japanese captions** in wall_rose/wall_sina/shiganshina and
   **watermarks** in wall_maria (faint, mid-right), marketplace (top-left),
   shiganshina_streets (tiny, top-right) — crop/cover in edit.
7. **Source resolutions below 1080×1920** for most assets (500–975px wide
   interiors; landscape 1280–1529px wide). Vertical 1080×1920 output needs
   crops + upscale — acceptable for Shorts but not true native 1080×1920.
8. **True character/Titan animation** (walk cycles, blinking, Titan strike
   motion) needs an image-to-video/video-gen tool that is **not available
   in this sandbox**. Available pipeline = Remotion/ffmpeg cinematic
   pan/zoom/tilt (Ken-Burns) over references + procedural SFX + Arabic
   overlays + captions. Prompt §10 forbids static-zoom-as-animation and §15
   requires reporting tool limits instead of pretending — hence the
   production approach must be approved explicitly (see §5).
9. Extra files `carla_yeager.png`, `hannes.png` — verified identities, not
   used in Part 01 per storyboard; reserved for later parts.

## 5. Production plan (after user decision on duration + approach)
- Vertical 9:16, 1080×1920, 30fps; shots cut at actual timestamps in §3.
- Camera: slow push-ins on hook, tilt-up reveal §05 (colossal_titan_reveal +
  titan_scale_reference), impact shake §06 (outer_gate breached state),
  push-in close-ups §08 on the three child refs (crop from front views).
- Text overlays (editing-stage Arabic, proper RTL shaping, Noto/Cairo font):
  سور ماريا / سور روز / سور سينا (§03), واش الأسوار كانت فعلاً كتحمي البشرية؟ +
  يتبع — الجزء الثاني (§09); word/phrase captions synced to voiceover.
- Audio: voice gain-matched to ~−16 LUFS target; music 10–15% (−20 to
  −16.5 dB, ducked under speech); generated SFX ~8% synced to visible beats
  (wind §01–04, rumble+riser §05, gate impact+debris §06, crowd/footsteps
  §07, soft accents §08, fade §09). No SFX file supplied → procedural synth.
- QC: logic/framing gates, full preview watch, contact sheets, v1/v2/v3
  versioning in `aot-part01/versions/`, final only after checks pass.
