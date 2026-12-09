// AoT Part 01 solids for the checkers: [x0, x1, y0, y1, z0, z1, label] per set piece in set.tsx.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  // NOTE: the three walls are camera subjects themselves (prop:wall/gate/titan keys), so they are
  // intentionally not solids — self-occlusion would fail every environment take. Houses below are
  // the logic solids the people must not enter.
  // houses (flanking the street, outside all stage paths)
  [-13.5, -8.5, 0, 4, -11.8, -7.2, 'house L1'], [8.2, 13.8, 0, 4, -12.6, -7.4, 'house R1'],
  [-12.8, -8.2, 0, 4, -0.1, 4.1, 'house L2'], [8.1, 12.9, 0, 4, -1.2, 3.2, 'house R2'],
  [-10.7, -6.3, 0, 4, -13, -9, 'house L3'], [6.3, 10.7, 0, 4, -13.5, -9.5, 'house R3'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'voiceover', kind: 'DURATION', why: 'User explicitly accepted the 72.28s Part 01 exception to the 90s kit minimum (decision recorded 2026-12-08); prompt SS1 also targets the actual voiceover duration.'},
];
