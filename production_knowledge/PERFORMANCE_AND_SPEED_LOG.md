# Performance and Speed Log (measured, this machine class: 2-core cloud sandbox)

| Part | VO | Build+gates+stills (excl. resets) | Fast preview render | Frames | s/frame | Notes |
|---|---|---|---|---|---|---|
| 01 | 72.28s | ~55 min (2 rounds gates fixes) | ~38 min (2168f, post-on then fast?) | 2168 | ~1.05 | first build; engine learning curve |
| 02 | 95.48s | ~45 min | ~35 min | 2865 | ~0.73 | lessons applied; fast-post mode proven |
| 03 | 102.77s | ~40 min | ~52 min | 3084 | ~1.0 | heavier scenes (crowds/tents/rig); 2 resets during render |
| 04 | 86.28s | ~35 min (incl. 3 gate-fix rounds) | ~38 min | 2589 | ~0.88 | waiver approved; 2 resets during renders; fast-post mode |
| 05 target | ≥90s | ≤30 min | ≤35 min | ~2700 | ≤0.8 | chunked render if part >100s |

Bottlenecks (measured): (1) WebGL software render on 2 cores dominates total time;
(2) gate-fix loops when lanes/sight-lines not pre-designed; (3) sandbox resets wiping
renders (mitigated by commit-before-render). Speed levers that worked: copy previous
story folder; fast-post exp flags; stills-before-gates iteration; hash-first asset triage.
Honest target: build+gates+stills ≤30 min/part once templates are reused; render time
floor is hardware-bound here (~35-55 min/part) — "2 videos/hour" needs the user's GPU
machine for final renders (render.command), which the kit already prescribes.
| 05 | 79.96s | ~55 min build+gates+stills | ~38 min (2399f, ~0.95s/f; 2 earlier attempts lost to resets) | 2399 | ~0.95 | waiver approved; chunked render planned for Part 06 |
