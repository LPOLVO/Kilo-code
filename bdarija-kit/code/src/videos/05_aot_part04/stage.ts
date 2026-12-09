// AoT Part 04 staging — cadet-only (no child looks after Part 03's passage of time).
// Training ground (from Part 03 set): harness pole x=-12.5,z=0.55 · rig x=-16 · barracks x=-17,z=-10.
// Balance test happens at the harness pole; trio watches from the sides in turn.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  switch (s.name) {
    case 'newchapter': { // trio enters the training grounds
      const wx = -5.5 + cl((lf - 20) / 170, 0, 1) * -6.5;
      P.push({who: 'eren2', p: [wx, 0, 3.6], act: 'walk', expr: 'worried', ry: -1.2});
      P.push({who: 'mikasa2', p: [wx + 1.4, 0, 4.2], act: 'walk', expr: 'neutral', ry: -1.2});
      P.push({who: 'armin2', p: [wx - 1.4, 0, 4.2], act: 'walk', expr: 'worried', ry: -1.2});
      P.push({who: 'cadet', p: [wx + 3.4, 0, 3.2], act: 'walk', expr: 'neutral', ry: -1.25});
      P.push({who: 'cadet', p: [wx - 3.2, 0, 3.1], act: 'walk', expr: 'worried', ry: -1.15});
      break; }
    case 'newcadets': // formation: trio among the recruits
      P.push({who: 'eren2', p: [-13.0, 0, 3.4], act: 'idle', expr: 'worried', ry: 0.15});
      P.push({who: 'mikasa2', p: [-11.8, 0, 4.0], act: 'idle', expr: 'neutral', ry: 0.1});
      P.push({who: 'armin2', p: [-14.2, 0, 4.0], act: 'idle', expr: 'worried', ry: 0.2});
      P.push({who: 'cadet', p: [-16.2, 0, 4.6], act: 'idle', expr: 'neutral', ry: 0.15});
      P.push({who: 'cadet', p: [-9.8, 0, 4.8], act: 'idle', expr: 'worried', ry: -0.1});
      P.push({who: 'cadet', p: [-15.0, 0, 5.6], act: 'present', expr: 'neutral', ry: 0.2});
      P.push({who: 'cadet', p: [-11.0, 0, 5.8], act: 'idle', expr: 'neutral', ry: 0.0});
      P.push({who: 'cadet', p: [-17.6, 0, 3.8], act: 'idle', expr: 'worried', ry: 0.25});
      break;
    case 'motivations': // cadets preparing, short individual beats across the yard
      P.push({who: 'cadet', p: [-14.6, 0, 2.8], ...seq(lf, [[0, 'idle', 'worried'], [70, 'present', 'neutral']]), ry: 0.4});
      P.push({who: 'cadet', p: [-11.8, 0, 4.6], ...seq(lf, [[0, 'idle', 'neutral'], [110, 'talk', 'worried']]), ry: -0.3});
      P.push({who: 'eren2', p: [-13.2, 0, 4.4], act: 'idle', expr: 'worried', ry: 0.5, gaze: [-16, 2, -4]});
      P.push({who: 'mikasa2', p: [-15.8, 0, 5.2], act: 'idle', expr: 'neutral', ry: 0.3});
      P.push({who: 'armin2', p: [-10.6, 0, 3.4], act: 'walk', expr: 'worried', ry: -0.9});
      P.push({who: 'cadet', p: [-17.4, 0, 4.4], act: 'idle', expr: 'neutral', ry: 0.35});
      break;
    case 'determination': // Eren's resolve close-up (Mikasa/Armin soft behind)
      P.push({who: 'eren2', p: [-13.0, 0, 3.2], ...seq(lf, [[0, 'idle', 'worried'], [60, 'present', 'angry']]), gaze: [-17, 2.5, -6]});
      P.push({who: 'mikasa2', p: [-11.4, 0, 2.3], act: 'idle', expr: 'neutral', ry: 0.3});
      P.push({who: 'armin2', p: [-14.6, 0, 2.3], act: 'idle', expr: 'worried', ry: 0.35});
      break;
    case 'instructor': { // Shadis introduced before the formation; cadets face him
      const sx = -16.5 + cl(lf / 130, 0, 1) * 3.2;
      P.push({who: 'shadis', p: [sx, 0, 1.6], ...seq(lf, [[0, 'walk', 'angry'], [135, 'present', 'angry']]), ry: lf < 135 ? 1.35 : 0.25, gaze: [-13, 1.2, 4]});
      P.push({who: 'eren2', p: [-13.4, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI + 0.3});
      P.push({who: 'mikasa2', p: [-12.2, 0, 5.2], act: 'idle', expr: 'neutral', ry: Math.PI + 0.15});
      P.push({who: 'armin2', p: [-14.6, 0, 5.2], act: 'idle', expr: 'worried', ry: Math.PI + 0.4});
      P.push({who: 'cadet', p: [-16.0, 0, 5.6], act: 'idle', expr: 'neutral', ry: Math.PI + 0.25});
      P.push({who: 'cadet', p: [-10.8, 0, 5.0], act: 'idle', expr: 'worried', ry: Math.PI});
      break; }
    case 'firsttraining': // basics: pulling ropes at the rig, others drilling
      P.push({who: 'cadet', p: [-15.4, 0, 0.6], ...seq(lf, [[0, 'pull', 'neutral'], [90, 'idle', 'worried']]), ry: Math.PI - 0.4});
      P.push({who: 'cadet', p: [-14.2, 0, 2.2], ...seq(lf, [[0, 'pull', 'worried'], [120, 'idle', 'neutral']]), ry: Math.PI + 0.3});
      P.push({who: 'eren2', p: [-12.2, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.5, gaze: [-15, 1.5, 0]});
      P.push({who: 'mikasa2', p: [-11.0, 0, 4.4], act: 'idle', expr: 'neutral', ry: Math.PI - 0.4});
      P.push({who: 'armin2', p: [-13.6, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.6});
      P.push({who: 'cadet', p: [-17.0, 0, 3.4], act: 'walk', expr: 'neutral', ry: 0.8});
      break;
    case 'gear': // the maneuver-gear test introduced at the harness frame
      P.push({who: 'eren2', p: [-12.5, 0, 1.6], act: 'idle', expr: 'worried', ry: 0.2, gaze: [-12.5, 2.2, 0.6]});
      P.push({who: 'shadis', p: [-10.9, 0, 2.8], act: 'idle', expr: 'angry', ry: -0.9, gaze: [-12.5, 1.6, 0.8]});
      P.push({who: 'mikasa2', p: [-14.0, 0, 3.0], act: 'idle', expr: 'neutral', ry: Math.PI + 0.5});
      P.push({who: 'armin2', p: [-11.4, 0, 4.4], act: 'idle', expr: 'worried', ry: Math.PI - 0.5});
      break;
    case 'mikasa': // Mikasa performs the balance test confidently
      P.push({who: 'mikasa2', p: [-12.5, 0, 0.8], ...seq(lf, [[0, 'idle', 'neutral'], [40, 'present', 'neutral']]), ry: 0.15, gaze: 'cam'});
      P.push({who: 'eren2', p: [-11.0, 0, 2.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.7, gaze: [-12.5, 1.6, 0.8]});
      P.push({who: 'armin2', p: [-14.1, 0, 2.2], act: 'idle', expr: 'worried', ry: Math.PI + 0.7, gaze: [-12.5, 1.6, 0.8]});
      P.push({who: 'shadis', p: [-10.8, 0, 1.2], act: 'idle', expr: 'angry', ry: -1.1, gaze: [-12.5, 1.6, 0.8]});
      break;
    case 'armin': // Armin concentrates, gradually improving (slight turn wobble)
      P.push({who: 'armin2', p: [-12.5, 0, 0.8], ...seq(lf, [[0, 'idle', 'worried'], [55, 'lookSide', 'worried'], [110, 'present', 'neutral']]), ry: 0.2, turn: 0.18});
      P.push({who: 'mikasa2', p: [-11.0, 0, 2.2], act: 'idle', expr: 'neutral', ry: Math.PI - 0.7, gaze: [-12.5, 1.6, 0.8]});
      P.push({who: 'eren2', p: [-14.1, 0, 2.2], act: 'idle', expr: 'worried', ry: Math.PI + 0.7, gaze: [-12.5, 1.6, 0.8]});
      P.push({who: 'shadis', p: [-10.8, 0, 1.2], act: 'idle', expr: 'angry', ry: -1.1, gaze: [-12.5, 1.6, 0.8]});
      break;
    case 'erenfail': // Eren's first failure at the pole
      P.push({who: 'eren2', p: [-12.5, 0, 0.8], ...seq(lf, [[0, 'pull', 'worried'], [35, 'slump', 'surprised']]), ry: 0.2, turn: 0.3});
      P.push({who: 'mikasa2', p: [-11.0, 0, 2.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.7, gaze: [-12.5, 1.4, 0.8]});
      P.push({who: 'armin2', p: [-14.2, 0, 2.2], act: 'idle', expr: 'worried', ry: Math.PI + 0.7, gaze: [-12.5, 1.4, 0.8]});
      P.push({who: 'shadis', p: [-10.7, 0, 1.4], act: 'idle', expr: 'angry', ry: -1.1, gaze: [-12.5, 1.4, 0.8]});
      break;
    case 'attempts': // repeated attempts, same spot, frustration building
      P.push({who: 'eren2', p: [-12.5, 0, 0.8], ...seq(lf, [[0, 'pull', 'angry'], [55, 'slump', 'worried'], [115, 'pull', 'angry'], [170, 'slump', 'sad']]), ry: 0.2, turn: 0.35});
      P.push({who: 'mikasa2', p: [-11.0, 0, 1.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.8, gaze: [-12.5, 1.4, 0.8]});
      P.push({who: 'armin2', p: [-10.9, 0, 3.3], act: 'idle', expr: 'sad', ry: Math.PI - 0.6, gaze: [-12.5, 1.4, 0.8]});
      P.push({who: 'cadet', p: [-15.6, 0, 4.8], act: 'idle', expr: 'worried', ry: Math.PI + 0.4});
      P.push({who: 'cadet', p: [-9.8, 0, 4.6], act: 'idle', expr: 'neutral', ry: Math.PI});
      break;
    case 'frustration': // Eren steps forward, shock and resolve (trio soft behind)
      P.push({who: 'eren2', p: [-12.3, 0, 2.4], ...seq(lf, [[0, 'idle', 'surprised'], [80, 'present', 'angry']]), gaze: [-16, 2, -5]});
      P.push({who: 'mikasa2', p: [-11.0, 0, 3.1], act: 'idle', expr: 'worried', ry: 0.4});
      P.push({who: 'armin2', p: [-14.2, 0, 3.4], act: 'idle', expr: 'worried', ry: 0.5});
      P.push({who: 'shadis', p: [-15.4, 0, 0.8], act: 'idle', expr: 'angry', ry: 0.9});
      break;
    case 'mystery': // Eren looks at his equipment, uncertainty (no defect revealed)
      P.push({who: 'eren2', p: [-12.5, 0, 1.3], ...seq(lf, [[0, 'idle', 'worried'], [70, 'lookSide', 'worried']]), ry: 0.25, gaze: [-12.5, 0.9, 0.7]});
      P.push({who: 'shadis', p: [-11.0, 0, 2.9], act: 'idle', expr: 'angry', ry: -1.0, gaze: [-12.5, 1.2, 1.2]});
      P.push({who: 'mikasa2', p: [-14.3, 0, 2.6], act: 'idle', expr: 'worried', ry: Math.PI + 0.6, gaze: [-12.5, 1.2, 1.2]});
      break;
    case 'cliff': // Eren by the platform, pullback over the training field
      P.push({who: 'eren2', p: [-12.4, 0, 2.2], act: 'idle', expr: 'worried', ry: Math.PI + 0.15, gaze: [-16, 3, -6]});
      P.push({who: 'mikasa2', p: [-11.2, 0, 3.4], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'armin2', p: [-13.6, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.15});
      P.push({who: 'shadis', p: [-15.2, 0, 1.0], act: 'idle', expr: 'angry', ry: 0.8});
      P.push({who: 'cadet', p: [-16.8, 0, 4.8], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'cadet', p: [-10.0, 0, 5.2], act: 'idle', expr: 'worried', ry: Math.PI});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [] as CarP[], meters: [] as MeterP[], things: {}, clock: 12, nStoryCars: 0};
}
export const _v3 = null as unknown as V3;
export const _W = W;
