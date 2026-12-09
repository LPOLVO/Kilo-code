# Environment Bible — recurring locations (single coherent world, Parts 01–05)

One engine set (`set.tsx` per story, copied forward). Coordinates in metres; camera looks −z by default.

## Wall Maria line (z=−14, height 13m + parapet)
- Segments with TWO gate gaps: outer gate x=0 (width 7.2, lintel above 9.2m), inner gate x=17 (width 7, towers at x=12.9/21.1).
- Materials: drawBrick('#a08b74') repeat (24,4); parapet teeth boxes every 4m.
- Signs: «سور ماريا» at x=−4.2 (visible from city), «البوابة الداخلية» over inner gate.
- States: Part 01 closed→outer breached at 44.44s; Part 02 inner breached at 82.9s; Parts 03–05 both gates open/ruined.
- Wall Rose z=−32 (13.5m), Wall Sina z=−50 (14m): always intact. Signs «سور روز»/«سور سينا» at x=−8.

## Shiganshina streets (z −12…+8, x ±12)
- Timber/brick houses w/ sloped tile roofs (cone 4-seg), wood doors, dark windows; market stalls at x=±4.6,z=5.8.
- Yeager home at (−6.5,−5.5): damaged in Part 02+ (shifted roof, rubble, beam by door).

## Refugee camp / quay (centre, z 4…18)
- Canvas tents rows at x=±7.5 (z 1.2 / 7.4 / 12.2), central lane |x|<4.5 kept clear for staging.
- Canal water plane z=16.5, stone quay z=12, boats at (±8, z≈17).

## Training ground (left/west, x −10…−20) — Parts 03–05, DO NOT REBUILD
- Harness pole frame: posts x=−13.3/−11.7, z=0.55, top beam y=3.55, ropes to y≈1.3. Balance-test spot (−12.5, 0.8).
- Wooden rig tower: posts (−18..−14, z −5..0), platforms y=3.4/6.35, hanging ropes, ladder west side.
- A-frame balance rigs (Part 04+): tripods at (−19.5,−6.5) and (−9.5,−6.5).
- Barracks: (−17,−10.5), wood 7×4.5×4m, roof cone, door+windows dark.
- Backdrop refs: rocky valley + watchtower (training_area_background), sunset silhouettes (atmosphere).

## Palette / materials (shared, from engine/look/draw.ts)
Wall brick #a08b74/#6e6152 · house brick #b99f7e/#7a6a54 · roofs #9a4a32 · wood #8a6844 ·
ground sidewalk #8f8069 tint · canvas tents #cfc4a8/#b8ab8d · stone #8d8478.
Lighting: TOD 'day' always; MOOD(t) ramps only for tragedy/cliffhangers (per-story look.ts).
Camera language: WS establish (sy 0.25–0.3) → MS people → CU emotion; ≤20m to subject (fog); el 30–44 over tent lanes.
