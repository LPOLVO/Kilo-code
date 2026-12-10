# Workflow — What About Bdarija production

## Mandatory intake (never skip)
1. Ask for the user's final voiceover file and wait.
2. Then ask for the background music file and wait. Both are mandatory before scene production or rendering.
3. Confirm voiceover duration is at least 90 seconds. If shorter, stop and request a longer file or explicit change to the requirement.
4. Place supplied files under `code/public/<story-id>/` and set their relative paths in the story's `set.tsx`. Never replace the supplied files without permission.

## Production sequence
1. Read `09_WHAT_ABOUT_BDARIJA.md` and the user's supplied references.
2. Align the timeline to the actual voiceover; the voiceover is the master clock for shots, captions, dialogue mouth movement and SFX.
3. Write a shot list for a natural Moroccan Darija mystery story: hook, escalation, clue/reveal, twist or cliffhanger.
4. Reuse approved character/environment assets. The user's blue-hoodie curly-haired character reference takes precedence over the legacy demo cast.
5. Build shots and animation; preserve character model and wardrobe across front/side/back views.
6. Mix voice 100%, background music 15%, SFX 8% default. Reduce music/SFX further if needed for intelligibility.
7. Run code checks, render a preview, watch the entire video, fix issues, then render final.

## Versions
Never overwrite previous renders. Save v1, v2, v3… and describe changes.
