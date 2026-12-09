// AoT Part 02 solids for the checkers: [x0, x1, y0, y1, z0, z1, label].
// Walls/gates/titans are camera subjects -> intentionally not solids (Part 01 lesson #3).
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-9.5, -3.5, 0, 4, -7.8, -3.2, 'yeager home'],
  [-13.5, -8.5, 0, 4, -11.8, -7.2, 'house L1'], [8.2, 13.8, 0, 4, -12.6, -7.4, 'house R1'],
  [-12.8, -8.2, 0, 4, -0.1, 4.1, 'house L2'], [8.1, 12.9, 0, 4, -1.2, 3.2, 'house R2'],
  [-10.7, -6.3, 0, 4, -13, -9, 'house L3'], [6.3, 10.7, 0, 4, -13.5, -9.5, 'house R3'],
  [12.1, 13.7, 0, 10, -14, -12.4, 'inner gate tower L'], [20.3, 21.9, 0, 10, -14, -12.4, 'inner gate tower R'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
