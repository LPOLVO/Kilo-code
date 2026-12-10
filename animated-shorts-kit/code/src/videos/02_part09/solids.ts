// Solids for checkers: [xmin,xmax,ymin,ymax,zmin,zmax,label] — Wall Rose, gatehouse, Trost houses.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-28, 28, 0, 11, -19, -17, 'wall rose'],
  [-3.95, -2.45, 0, 6.9, -17.7, -16.1, 'gate post L'],
  [2.45, 3.95, 0, 6.9, -17.7, -16.1, 'gate post R'],
  [-11, -7.4, 0, 4.6, -11, -8, 'house L1'],
  [9.2, 12.8, 0, 4.8, -12, -9, 'house R1'],
  [-15.8, -12.6, 0, 4.2, -14, -11, 'house L2'],
  [12.7, 15.9, 0, 4.4, -15, -12, 'house R2'],
  [-9.8, -6.6, 0, 4.0, -15.5, -12.5, 'house L3'],
  [6.7, 9.9, 0, 4.1, -16, -13, 'house R3'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'voiceover', kind: 'DURATION', why: 'User explicitly waived the 90s minimum on 2026-12-10 ("لا مشكلة ان كان الفيديو او ال voiceover اقل من 90s"); supplied 87.07s voiceover used as-is, no silence padding.'},
];
