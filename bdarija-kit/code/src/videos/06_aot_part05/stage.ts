// AoT Part 05 staging — direct continuation of Part 04's final moment at the harness pole.
// Camera-side rule (learned Part 04): decide azimuth first; non-subjects on the FAR side.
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
    case 'aftermath': // Eren at the pole after repeated failures; yard still active behind
      P.push({who: 'eren2', p: [-12.5, 0, 0.8], ...seq(lf, [[0, 'slump', 'worried'], [90, 'idle', 'sad']]), ry: 0.2, gaze: [-12.5, 0.9, 0.7]});
      P.push({who: 'mikasa2', p: [-17.8, 0, 5.4], act: 'idle', expr: 'worried', ry: Math.PI - 0.7, gaze: [-12.5, 1.2, 0.8]});
      P.push({who: 'armin2', p: [-18.6, 0, 4.4], act: 'idle', expr: 'worried', ry: Math.PI - 0.6, gaze: [-12.5, 1.2, 0.8]});
      P.push({who: 'cadet', p: [-15.8, 0, 4.6], act: 'walk', expr: 'neutral', ry: 0.8});
      P.push({who: 'cadet', p: [-17.2, 0, 3.2], act: 'idle', expr: 'worried', ry: 0.4});
      break;
    case 'instructor': { // Shadis walks in and re-inspects the equipment
      const sx = -10.4 + cl((lf - 15) / 110, 0, 1) * -2.5;
      P.push({who: 'shadis', p: [sx, 0, 2.0], ...seq(lf, [[0, 'walk', 'angry'], [125, 'idle', 'angry']]), ry: lf < 125 ? -1.5 : -0.9, gaze: [-12.5, 1.1, 0.8]});
      P.push({who: 'eren2', p: [-12.5, 0, 0.8], act: 'idle', expr: 'worried', ry: 0.25, gaze: [sx, 1.4, 2.0]});
      P.push({who: 'mikasa2', p: [-13.5, 0, -1.5], act: 'idle', expr: 'neutral', ry: 0.4});
      P.push({who: 'armin2', p: [-11.3, 0, -1.8], act: 'idle', expr: 'worried', ry: Math.PI + 0.5});
      break; }
    case 'discovery': // close: Shadis examining the belt, Eren watching (cause: the belt, per narration)
      P.push({who: 'shadis', p: [-11.8, 0, 1.7], ...seq(lf, [[0, 'idle', 'angry'], [80, 'present', 'angry']]), ry: -1.2, gaze: [-12.5, 1.0, 0.8]});
      P.push({who: 'eren2', p: [-12.5, 0, 0.8], act: 'idle', expr: 'surprised', ry: 0.3, gaze: [-11.8, 1.1, 1.7]});
      P.push({who: 'mikasa2', p: [-17.6, 0, 5.0], act: 'idle', expr: 'worried', ry: Math.PI - 0.6});
      break;
    case 'corrected': // belt corrected (exterior only), Eren prepares again
      P.push({who: 'shadis', p: [-14.2, 0, 2.2], act: 'idle', expr: 'angry', ry: 0.9, gaze: 'cam'});
      P.push({who: 'eren2', p: [-12.5, 0, 0.8], ...seq(lf, [[0, 'idle', 'worried'], [70, 'present', 'worried']]), ry: 0.2, gaze: 'cam'});
      P.push({who: 'mikasa2', p: [-18.4, 0, 5.4], act: 'idle', expr: 'neutral', ry: Math.PI - 0.5});
      P.push({who: 'armin2', p: [-17.6, 0, 4.8], act: 'idle', expr: 'worried', ry: Math.PI + 0.5});
      break;
    case 'success': // Eren maintains balance — stable, earned
      P.push({who: 'eren2', p: [-12.5, 0, 0.8], ...seq(lf, [[0, 'idle', 'worried'], [45, 'present', 'neutral']]), ry: 0.15, gaze: 'cam'});
      P.push({who: 'mikasa2', p: [-17.8, 0, 5.0], act: 'idle', expr: 'neutral', ry: Math.PI - 0.7, gaze: [-12.5, 1.5, 0.8]});
      P.push({who: 'armin2', p: [-18.6, 0, 4.2], act: 'present', expr: 'happy', ry: Math.PI - 0.6, gaze: [-12.5, 1.5, 0.8]});
      P.push({who: 'shadis', p: [-14.2, 0, 2.2], act: 'idle', expr: 'angry', ry: Math.PI + 0.7, gaze: [-12.5, 1.5, 0.8]});
      break;
    case 'confidence': // Eren CU, new determination; trio soft behind (north side)
      P.push({who: 'eren2', p: [-12.6, 0, 2.6], ...seq(lf, [[0, 'idle', 'worried'], [80, 'present', 'angry']]), gaze: [-16, 2, -5]});
      P.push({who: 'mikasa2', p: [-11.2, 0, 4.4], act: 'idle', expr: 'neutral', ry: 0.35});
      P.push({who: 'armin2', p: [-14.0, 0, 4.4], act: 'idle', expr: 'worried', ry: 0.4});
      break;
    case 'grouptrain': { // wide yard: cadets moving between training areas
      const w = (dx: number, dz: number, d0: number) => [dx + cl((lf - d0) / 170, 0, 1) * -2.5, 0, dz + cl((lf - d0) / 170, 0, 1) * 1.5] as V3;
      P.push({who: 'cadet', p: w(-11, 4.5, 0), act: 'walk', expr: 'neutral', ry: -1.1});
      P.push({who: 'cadet', p: w(-14, 5.5, 15), act: 'walk', expr: 'worried', ry: -1.0});
      P.push({who: 'cadet', p: w(-17, 4.2, 30), act: 'walk', expr: 'neutral', ry: -1.2});
      P.push({who: 'eren2', p: w(-12.5, 3.2, 10), act: 'walk', expr: 'worried', ry: -1.15});
      P.push({who: 'mikasa2', p: w(-15.5, 6.2, 25), act: 'walk', expr: 'neutral', ry: -1.1});
      P.push({who: 'armin2', p: w(-10.2, 6.0, 40), act: 'walk', expr: 'worried', ry: -1.05});
      P.push({who: 'shadis', p: [-13.5, 0, 1.8], act: 'idle', expr: 'angry', ry: 0.6});
      break; }
    case 'teamwork': // coordinated groups at the rig
      P.push({who: 'cadet', p: [-15.4, 0, 0.6], ...seq(lf, [[0, 'pull', 'neutral'], [120, 'idle', 'neutral']]), ry: Math.PI - 0.4});
      P.push({who: 'cadet', p: [-14.2, 0, 2.2], ...seq(lf, [[0, 'pull', 'worried'], [140, 'idle', 'worried']]), ry: Math.PI + 0.3});
      P.push({who: 'cadet', p: [-16.8, 0, 1.4], act: 'pull', expr: 'neutral', ry: Math.PI - 0.2});
      P.push({who: 'eren2', p: [-12.2, 0, 3.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.5, gaze: [-15, 1.5, 0]});
      P.push({who: 'mikasa2', p: [-11.0, 0, 4.6], act: 'idle', expr: 'neutral', ry: Math.PI - 0.4});
      P.push({who: 'armin2', p: [-13.6, 0, 4.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.6});
      break;
    case 'standouts': // friendships/rivalry: cadets showing abilities around the yard
      P.push({who: 'cadet', p: [-14.8, 0, 3.4], ...seq(lf, [[0, 'present', 'neutral'], [100, 'idle', 'worried']]), ry: 0.5});
      P.push({who: 'cadet', p: [-11.6, 0, 2.8], ...seq(lf, [[0, 'idle', 'worried'], [80, 'talk', 'neutral']]), ry: -0.7, gaze: [-14.8, 1.2, 3.4]});
      P.push({who: 'eren2', p: [-13.2, 0, 5.0], act: 'idle', expr: 'worried', ry: 0.4});
      P.push({who: 'mikasa2', p: [-16.2, 0, 5.4], act: 'idle', expr: 'neutral', ry: 0.3});
      P.push({who: 'armin2', p: [-10.4, 0, 4.6], act: 'idle', expr: 'worried', ry: -0.4});
      P.push({who: 'cadet', p: [-17.8, 0, 2.6], act: 'present', expr: 'neutral', ry: 0.6});
      break;
    case 'mikasa': // Mikasa among the strongest: controlled pull training
      P.push({who: 'mikasa2', p: [-15.0, 0, 0.9], ...seq(lf, [[0, 'pull', 'neutral'], [70, 'idle', 'neutral']]), ry: Math.PI - 0.3, gaze: 'cam'});
      P.push({who: 'eren2', p: [-12.6, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.6, gaze: [-15, 1.4, 0.9]});
      P.push({who: 'armin2', p: [-13.8, 0, 4.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.5, gaze: [-15, 1.4, 0.9]});
      break;
    case 'armin': // Armin relies on intelligence: observing/thinking by the rig
      P.push({who: 'armin2', p: [-12.8, 0, 2.8], ...seq(lf, [[0, 'lookSide', 'worried'], [70, 'think', 'worried']]), ry: Math.PI - 0.8, gaze: [-15, 1.4, 0.9]});
      P.push({who: 'mikasa2', p: [-10.6, 0, 1.8], act: 'idle', expr: 'neutral', ry: Math.PI - 0.4});
      P.push({who: 'eren2', p: [-14.3, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.7, gaze: [-15, 1.4, 0.9]});
      P.push({who: 'cadet', p: [-16.4, 0, 1.4], act: 'pull', expr: 'neutral', ry: Math.PI - 0.3});
      break;
    case 'eren': // Eren's determination at the second rope
      P.push({who: 'eren2', p: [-14.2, 0, 0.9], ...seq(lf, [[0, 'pull', 'angry'], [110, 'idle', 'worried']]), ry: Math.PI - 0.3, gaze: 'cam'});
      P.push({who: 'mikasa2', p: [-17.8, 0, 1.6], act: 'idle', expr: 'neutral', ry: Math.PI - 0.5, gaze: [-14.2, 1.3, 0.9]});
      P.push({who: 'armin2', p: [-17.4, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI + 0.5, gaze: [-14.2, 1.3, 0.9]});
      break;
    case 'mysterious': { // a different cadet among them: calm, strong, surprising (Annie basis, unnamed)
      P.push({who: 'annie', p: [-15.2, 0, 0.9], ...seq(lf, [[0, 'idle', 'neutral'], [120, 'present', 'neutral']]), ry: Math.PI - 0.25, gaze: [-11, 1.3, 3.5]});
      P.push({who: 'eren2', p: [-17.4, 0, 4.4], act: 'idle', expr: 'surprised', ry: Math.PI - 0.7, gaze: [-15.2, 1.4, 0.9]});
      P.push({who: 'mikasa2', p: [-17.8, 0, 1.8], act: 'idle', expr: 'neutral', ry: Math.PI - 0.5, gaze: [-15.2, 1.4, 0.9]});
      P.push({who: 'armin2', p: [-18.2, 0, 3.0], act: 'idle', expr: 'worried', ry: Math.PI - 0.8, gaze: [-15.2, 1.4, 0.9]});
      P.push({who: 'cadet', p: [-11.6, 0, 5.2], act: 'idle', expr: 'surprised', ry: Math.PI + 0.3, gaze: [-15.2, 1.4, 0.9]});
      break; }
    case 'who': // mysterious cadet close-up push-in (identity kept mysterious/unnamed)
      P.push({who: 'annie', p: [-15.0, 0, 1.6], ...seq(lf, [[0, 'idle', 'neutral'], [80, 'lookSide', 'neutral']]), ry: 0.5});
      P.push({who: 'eren2', p: [-12.8, 0, 4.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.6, gaze: [-15, 1.4, 1.6]});
      P.push({who: 'mikasa2', p: [-11.6, 0, 4.8], act: 'idle', expr: 'neutral', ry: Math.PI - 0.4, gaze: [-15, 1.4, 1.6]});
      break;
    case 'cliff': // pullback: mysterious cadet + trio, training ground behind
      P.push({who: 'annie', p: [-14.6, 0, 1.8], act: 'idle', expr: 'neutral', ry: 0.35});
      P.push({who: 'eren2', p: [-12.8, 0, 3.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.3});
      P.push({who: 'mikasa2', p: [-11.6, 0, 4.4], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'armin2', p: [-13.8, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI + 0.2});
      P.push({who: 'shadis', p: [-16.4, 0, 0.6], act: 'idle', expr: 'angry', ry: 0.7});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [] as CarP[], meters: [] as MeterP[], things: {}, clock: 12, nStoryCars: 0};
}
export const _v3 = null as unknown as V3;
export const _W = W;
