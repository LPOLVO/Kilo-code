// AoT Part 03 solids: [x0, x1, y0, y1, z0, z1, label]. Walls/gates/titans are camera subjects (not solids).
// Camp tents flank the central lane (|x|>=4.5); harness/rig posts at the training ground.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-13.5, -8.5, 0, 4, -11.8, -7.2, 'house L1'], [8.2, 13.8, 0, 4, -12.6, -7.4, 'house R1'],
 [8.1, 12.9, 0, 4, -1.2, 3.2, 'house R2'],
  // barracks behind the training rig
  [-20.5, -13.5, 0, 4.5, -12.5, -8.5, 'barracks'],
  // camp tents (two rows flanking the lane)
  [-9.6, -5.4, 0, 2.6, 5.8, 9.0, 'tent L1'], [-9.6, -5.4, 0, 2.6, 10.6, 13.8, 'tent L2'],
  [5.4, 9.6, 0, 2.6, 5.8, 9.0, 'tent R1'], [5.4, 9.6, 0, 2.6, 10.6, 13.8, 'tent R2'],
  [-9.6, -5.4, 0, 2.6, -0.4, 2.8, 'tent L0'], [5.4, 9.6, 0, 2.6, -0.4, 2.8, 'tent R0'],
  // training rig posts + harness frame posts
  [-18.3, -17.7, 0, 7, -5.3, -4.7, 'rig post A'], [-14.3, -13.7, 0, 7, -5.3, -4.7, 'rig post B'],
  [-18.3, -17.7, 0, 7, -0.3, 0.3, 'rig post C'], [-14.3, -13.7, 0, 7, -0.3, 0.3, 'rig post D'],
  [-13.5, -13.1, 0, 3.6, 0.3, 0.8, 'harness frame L'], [-11.9, -11.5, 0, 3.6, 0.3, 0.8, 'harness frame R'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [
  {key: 'voiceover', kind: 'DURATION', why: 'Voiceover is 79.96s (<90s kit minimum). User explicitly approved a documented Part 05 exception on 2026-12-09 (same precedent as Parts 01 and 04): build on the real duration, no padding, no cuts, no invented narration.'},
];
