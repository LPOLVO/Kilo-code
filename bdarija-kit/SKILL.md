---
name: animated-shorts-kit
description: Create Moroccan Darija mystery-story animations for What About Bdarija (YouTube Shorts, TikTok and Instagram Reels) with Three.js and Remotion. Use when planning, scripting, building, checking or improving a 90-second-or-longer Moroccan Darija mystery animation with user-supplied voiceover, background music and recurring character references.
---

# Animated Shorts Kit

A production kit adapted for the What About Bdarija channel: Moroccan Darija mystery, suspense, strange events and cliffhanger storytelling. The original grocery/downtown demo assets are technical examples only; never force their 1930s setting or cast into a new story.

## What is inside
| Folder | What | Read it when |
|---|---|---|
| `references/01_WORKFLOW.md` | The 4-step method + versions, render, checks | Always first |
| `references/02_STORY_FORMULA.md` | Hook, story arc, details, ending, captions, sound | Writing the script |
| `references/03_CAMERA_GRAMMAR.md` | Measured camera rules (push-ins, travel instead of cutting, framing) | Planning shots |
| `references/04_SHAPE_GUIDE.md` | Character shapes, proportions, line weight | Building/editing characters |
| `references/05_AGENT_TEAM.md` | Ready prompts for the agent team, the director and the judge | Improving a version |
| `references/06_CHECKS.md` | Logic + framing checklists and hard gates | Before every render |
| `references/07_BASIC_LIGHT.md` | Simple light rules | Lighting a scene |
| `references/08_PREMIUM_LIGHT.md` | Premium light and visual quality checks | Making it look premium |
| `references/09_WHAT_ABOUT_BDARIJA.md` | Channel identity, Moroccan Darija rules, character continuity, sound mix and 90-second minimum | Always |
| `library/characters/` | Legacy demo cast only; do not substitute for the channel character | Technical reference only |
| `library/environments/` | Legacy example environments and props; adapt or create story-specific environments | Reference only |
| `code/` | Remotion/Three.js rendering engine, camera, sets, checkers and audio mix support; legacy demo visuals need channel-specific character/environment adaptation | Building the video — read `code/CODE_README.md` |

## Mandatory user-first production workflow
1. **Do not generate shots, build scenes, or start rendering immediately.** First ask the user to provide the finished voiceover audio file. Wait for the actual file. Do not invent, synthesize, or replace the user's narration.
2. After receiving the voiceover, ask the user to provide the background music file. Wait for it. The background music is mandatory and must be mixed at **15% volume (0.15)** by default. Do not choose a track on the user's behalf.
3. Only after both files are received, inspect their durations and technical compatibility, transcribe/align the actual voiceover, and plan the animation to its real timing. If the voiceover is shorter than **90 seconds**, stop and tell the user it does not meet the minimum; ask for a longer voiceover or an explicit revised requirement. Never stretch silence or loop visuals just to fake 90 seconds.
4. Write the complete script/shot plan in **natural Moroccan Darija only** (unless the user explicitly requests another language). Avoid Modern Standard Arabic, literal translations, and unnatural regional mixing. Preserve the user's exact story wording where supplied.
5. Build the storyboard around a strong first-seconds hook, steadily rising mystery, visual reveals, and a satisfying twist or cliffhanger. For multipart stories, preserve continuity and end each non-final part with a clear reason to watch the next part.
6. Use the user's supplied What About Bdarija character references as the source of truth. Preserve the same curly dark hair, face geometry, blue hoodie, body proportions, colors, and silhouette in every shot. Build front, side, three-quarter and back views as the same model; the back view must be the true reverse of the front design (same hood, seams, pocket/drawstrings where visible, hair volume and proportions), never a redesigned character. Do not use the legacy white-ball 1930s characters as substitutes.
7. Use the requested animation direction: expressive stylized cartoon character(s) in a detailed 3D environment, cinematic lighting, readable acting, purposeful camera movement, and consistent assets. New story-specific sets and props should match the approved reference style.
8. Add only subtle, scene-matched SFX. Default SFX level is **8% (0.08)**; keep them below the voice and never let them startle or overpower the narration. No SFX spam.
9. Mix: voiceover 100%, background music 15%, SFX 8% by default. Duck music further under speech when necessary. Check clipping, intelligibility, and the whole timeline.
10. Render only after the voiceover, music, duration, continuity, story logic and framing checks pass. Watch the full preview, not only sample frames. Keep every version (v1, v2, v3…). Ask the user before changing their supplied voiceover, music, story, or character design.

## Story and duration
- **Hard minimum: 90 seconds.** The actual rendered composition duration must follow the supplied voiceover duration; it may be longer only when the user explicitly requests it.
- The voiceover is the master clock: shots, mouth movement, captions and SFX must align to it. Do not write a new narration after the user has supplied a final voiceover unless asked.
- The user's channel is Moroccan Darija mystery storytelling, not generic English viral explainers.

## Light
Version 2 of this kit includes the premium light from our second video: two tiers, **Lite** (premium light + colour) and **Full** (Lite + sun-following face shading + brush line weight). Recommend trying both on the first preview. After v1, use the method in `08_PREMIUM_LIGHT.md`: measure against the reference, fix the biggest difference, measure again.
