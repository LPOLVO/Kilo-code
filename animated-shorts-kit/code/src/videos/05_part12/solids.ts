// Solids: Trost city collision geometry for LOGIC check (2D X/Z overlap only).
// Only vertical obstacles (walls, buildings) that people shouldn't walk through horizontally.
// Ground/roof vertical positioning is handled by staging, not this check.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // Wall Rose segments
  [-55, -45, 0, 22, -42, -38, 'wall L'],
  [45, 55, 0, 22, -42, -38, 'wall R'],
  // Gatehouse
  [-5, 5, 0, 18, -38, -34, 'gatehouse'],
  // Buildings along streets (vertical obstacles)
  [-40, -30, 0, 15, -20, -10, 'bldg L1'],
  [30, 40, 0, 15, -20, -10, 'bldg R1'],
  [-35, -25, 0, 12, 10, 20, 'bldg L2'],
  [25, 35, 0, 12, 10, 20, 'bldg R2'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'voiceover', kind: 'DURATION', why: 'User waived the 90s minimum (2026-12-10 for Parts 9-11, confirmed again for Part 12: proceed without asking); supplied ~89.9s voiceover used as-is, no padding.'},
];