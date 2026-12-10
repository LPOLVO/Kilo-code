# CHANGELOG
## 2026-12-10 — Project recovery & memory creation
- Recovered project from user attachments (skill ZIP, Part 09 ZIP, Part 01 MP4). ZIP integrity OK.
- Verified: Part 01 style/metadata, Part 09 music SHA = manifest, VO 87.07 s MP3-in-.wav, SFX durations, image sizes/formats, duplicated prompt blocks in Part 09 prompt, stale reports vs VO file.
- Restored into repo without modifying originals: `animated-shorts-kit/`, `Attack_on_Titan_Part_09/`, `reference_videos/Part_01_reference_7f82f372.mp4`.
- Created `PROJECT_MEMORY/`: PROJECT_HANDOFF, MODEL_HANDOFF, MASTER_PRODUCTION_RULES, PROJECT_INDEX, EPISODE_TRACKER, PRODUCTION_NOTES, ASSET_REGISTER, VISUAL_CONTINUITY, KNOWN_ISSUES, CHECKSUMS.sha256, CHANGELOG.
- User confirmed stickman 3D (Part 01) style for continuation. Re-uploaded MP4/ZIP SHA-identical to first copies (no change).
- Backup: originals bundle in /artifacts (see report). Repo changes committed on session branch.
- Next: Part 09 stickman build (timeline → scenes → gates → preview → render).
