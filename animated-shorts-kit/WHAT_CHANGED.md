# What changed in this What About Bdarija adaptation

- Reworked `SKILL.md` around the channel's Moroccan Darija mystery-story format.
- Added `references/09_WHAT_ABOUT_BDARIJA.md` as the production bible for language, character continuity, audio and delivery.
- Replaced the generic 45–65 second story formula with a 90-second minimum and voiceover-led timeline.
- Reworked workflow, agent prompts and checks to require the user's voiceover first and background music second.
- Added audio mix configuration: voice 100%, background music 15%, subtle SFX 8% default.
- Added SFX scheduling to the Remotion video composition.
- Added render gates for voiceover/music files, minimum duration, and SFX/music levels.
- Fixed timeline token normalization to preserve Arabic/Darija Unicode words.
- Marked the original 1930s character and environment libraries as legacy examples, not replacements for the user's recurring blue-hoodie character.

## Important implementation note
The included Three.js/Remotion engine originated as a 1930s grocery/downtown demo. Its audio and timing pipeline have been adapted here, and the production instructions now require building/adapting the channel's character and story-specific environments from the user's references. This ZIP does not contain the user's complete approved 3D character model assets, so the character must still be created/adapted from the reference images before a final channel-quality render.
