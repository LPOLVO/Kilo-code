// AoT Part 07 staging — cadet-only. Marco: NO verified reference exists; he appears only as a
// generic-cadet figure in group context (never a CU, never a substituted named look). See KNOWN_ISSUES.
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
    case 'continuation': // new phase: trio enters the next training period together
      P.push({who: 'eren2', p: [-13.0, 0, 3.4], act: 'idle', expr: 'worried', ry: 0.2});
      P.push({who: 'mikasa2', p: [-11.8, 0, 4.1], act: 'idle', expr: 'neutral', ry: 0.1});
      P.push({who: 'armin2', p: [-14.2, 0, 4.1], act: 'idle', expr: 'worried', ry: 0.3});
      P.push({who: 'cadet', p: [-15.8, 0, 4.8], act: 'walk', expr: 'neutral', ry: -0.8});
      P.push({who: 'cadet', p: [-9.8, 0, 1.8], act: 'walk', expr: 'worried', ry: -1.0});
      break;
    case 'timepasses': { // days into months: cadets drilling across the yard
      const w = (dx: number, dz: number, d0: number) => [dx + cl((lf - d0) / 220, 0, 1) * -2.2, 0, dz + cl((lf - d0) / 220, 0, 1) * 1.4] as V3;
      P.push({who: 'cadet', p: w(-11, 4.4, 0), act: 'walk', expr: 'neutral', ry: -1.1});
      P.push({who: 'cadet', p: w(-14.5, 5.4, 20), act: 'walk', expr: 'worried', ry: -1.0});
      P.push({who: 'eren2', p: w(-12.8, 3.4, 10), act: 'walk', expr: 'worried', ry: -1.15});
      P.push({who: 'mikasa2', p: w(-15.8, 4.8, 30), act: 'walk', expr: 'neutral', ry: -1.1});
      P.push({who: 'armin2', p: w(-10.4, 5.8, 45), act: 'walk', expr: 'worried', ry: -1.05});
      P.push({who: 'shadis', p: [-13.5, 0, 1.8], act: 'idle', expr: 'angry', ry: 0.6});
      break; }
    case 'cooperation': // coordinated groups at the rig (Part 06 discipline pattern)
      P.push({who: 'cadet', p: [-15.4, 0, 0.6], ...seq(lf, [[0, 'pull', 'neutral'], [120, 'idle', 'neutral']]), ry: Math.PI - 0.4});
      P.push({who: 'cadet', p: [-14.2, 0, 2.2], ...seq(lf, [[0, 'pull', 'worried'], [140, 'idle', 'worried']]), ry: Math.PI + 0.3});
      P.push({who: 'cadet', p: [-16.8, 0, 1.4], act: 'pull', expr: 'neutral', ry: Math.PI - 0.2});
      P.push({who: 'eren2', p: [-12.2, 0, 3.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.5, gaze: [-15, 1.5, 0]});
      P.push({who: 'mikasa2', p: [-11.0, 0, 4.6], act: 'idle', expr: 'neutral', ry: Math.PI - 0.4});
      P.push({who: 'armin2', p: [-13.6, 0, 4.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.6});
      break;
    case 'mikasa': // Mikasa standout (Part 06 pattern)
      P.push({who: 'mikasa2', p: [-15.0, 0, 0.9], ...seq(lf, [[0, 'pull', 'neutral'], [70, 'idle', 'neutral']]), ry: Math.PI - 0.3, gaze: 'cam'});
      P.push({who: 'eren2', p: [-12.8, 0, 2.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.6, gaze: [-15, 1.4, 0.9]});
      P.push({who: 'armin2', p: [-13.8, 0, 4.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.5, gaze: [-15, 1.4, 0.9]});
      break;
    case 'eren': // Eren determination (Part 06 pattern, final positions)
      P.push({who: 'eren2', p: [-14.2, 0, 0.9], ...seq(lf, [[0, 'pull', 'angry'], [110, 'idle', 'worried']]), ry: Math.PI - 0.3, gaze: 'cam'});
      P.push({who: 'mikasa2', p: [-17.8, 0, 1.6], act: 'idle', expr: 'neutral', ry: Math.PI - 0.5, gaze: [-14.2, 1.3, 0.9]});
      P.push({who: 'armin2', p: [-17.4, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI + 0.5, gaze: [-14.2, 1.3, 0.9]});
      break;
    case 'armin': // Armin method (Part 06 pattern)
      P.push({who: 'armin2', p: [-12.8, 0, 2.8], ...seq(lf, [[0, 'lookSide', 'worried'], [80, 'think', 'worried']]), ry: Math.PI - 0.8, gaze: [-15, 1.4, 0.9]});
      P.push({who: 'mikasa2', p: [-10.6, 0, 1.8], act: 'idle', expr: 'neutral', ry: Math.PI - 0.4});
      P.push({who: 'eren2', p: [-14.3, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.7, gaze: [-15, 1.4, 0.9]});
      P.push({who: 'cadet', p: [-16.4, 0, 1.4], act: 'pull', expr: 'neutral', ry: Math.PI - 0.3});
      break;
    case 'marco': // Marco intro CONSERVATIVE: generic cadet beside Jean in group context, no CU on him
      P.push({who: 'jean', p: [-13.4, 0, 3.0], ...seq(lf, [[0, 'present', 'proud'], [150, 'idle', 'neutral']]), ry: 0.4, gaze: [-12.0, 1.3, 3.8]});
      P.push({who: 'cadet', p: [-12.0, 0, 3.8], act: 'idle', expr: 'neutral', ry: -0.6, gaze: [-13.4, 1.3, 3.0]}); // Marco stand-in (generic, unverified identity)
      P.push({who: 'eren2', p: [-15.2, 0, 4.6], act: 'idle', expr: 'worried', ry: 0.3});
      P.push({who: 'mikasa2', p: [-11.2, 0, 5.0], act: 'idle', expr: 'neutral', ry: -0.2});
      P.push({who: 'cadet', p: [-16.6, 0, 2.4], act: 'idle', expr: 'neutral', ry: 0.5});
      break;
    case 'years': { // three years pass: long drills, yard activity, trio persistent
      const w = (dx: number, dz: number, d0: number) => [dx + cl((lf - d0) / 240, 0, 1) * -2.4, 0, dz + cl((lf - d0) / 240, 0, 1) * 1.6] as V3;
      P.push({who: 'eren2', p: w(-11.5, 3.6, 0), act: 'walk', expr: 'worried', ry: -1.15});
      P.push({who: 'mikasa2', p: w(-13.5, 4.4, 20), act: 'walk', expr: 'neutral', ry: -1.1});
      P.push({who: 'armin2', p: w(-10.6, 5.4, 40), act: 'walk', expr: 'worried', ry: -1.05});
      P.push({who: 'cadet', p: w(-16, 4.6, 10), act: 'walk', expr: 'neutral', ry: -1.1});
      P.push({who: 'cadet', p: w(-17.5, 3.2, 35), act: 'walk', expr: 'worried', ry: -1.2});
      P.push({who: 'shadis', p: [-13.8, 0, 1.6], act: 'idle', expr: 'angry', ry: 0.7});
      break; }
    case 'graduation': // assembly formation on graduation day
      P.push({who: 'eren2', p: [-13.2, 0, 3.6], act: 'idle', expr: 'worried', ry: 0.25});
      P.push({who: 'mikasa2', p: [-12.0, 0, 4.2], act: 'idle', expr: 'neutral', ry: 0.1});
      P.push({who: 'armin2', p: [-14.4, 0, 4.2], act: 'idle', expr: 'worried', ry: 0.35});
      P.push({who: 'jean', p: [-15.6, 0, 3.4], act: 'idle', expr: 'proud', ry: 0.3});
      P.push({who: 'connie', p: [-10.8, 0, 3.4], act: 'idle', expr: 'happy', ry: -0.1});
      P.push({who: 'sasha', p: [-16.8, 0, 4.6], act: 'idle', expr: 'happy', ry: 0.4});
      P.push({who: 'annie', p: [-11.6, 0, 2.2], act: 'idle', expr: 'neutral', ry: 0.15});
      P.push({who: 'historia', p: [-14.8, 0, 5.6], act: 'idle', expr: 'neutral', ry: 0.3});
      P.push({who: 'ymir', p: [-9.8, 0, 5.0], act: 'idle', expr: 'neutral', ry: -0.2});
      P.push({who: 'reiner', p: [-18.0, 0, 3.6], act: 'idle', expr: 'neutral', ry: 0.3});
      P.push({who: 'bertholdt', p: [-17.0, 0, 5.8], act: 'idle', expr: 'neutral', ry: 0.25});
      P.push({who: 'shadis', p: [-13.4, 0, 1.6], act: 'present', expr: 'angry', ry: 0.1});
      break;
    case 'rank14': // ranks 1-4 in spoken order across the yard (camera visits each)
      P.push({who: 'mikasa2', p: [-11.5, 0, 2.5], act: 'idle', expr: 'neutral', ry: 0.15});
      P.push({who: 'reiner', p: [-13.0, 0, 2.0], act: 'idle', expr: 'neutral', ry: 0.1});
      P.push({who: 'bertholdt', p: [-14.5, 0, 2.5], act: 'idle', expr: 'neutral', ry: 0.2});
      P.push({who: 'annie', p: [-16.0, 0, 2.0], act: 'idle', expr: 'neutral', ry: 0.15});
      P.push({who: 'eren2', p: [-12.4, 0, 5.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.3});
      P.push({who: 'armin2', p: [-14.6, 0, 5.4], act: 'idle', expr: 'worried', ry: Math.PI + 0.3});
      P.push({who: 'shadis', p: [-18.4, 0, 1.6], act: 'idle', expr: 'angry', ry: 0.5});
      break;
    case 'rank57': // ranks 5-7: Eren, Jean, Marco (generic conservative figure, no CU claim)
      P.push({who: 'eren2', p: [-11.5, 0, 2.5], act: 'idle', expr: 'worried', ry: 0.15});
      P.push({who: 'jean', p: [-13.0, 0, 2.2], act: 'idle', expr: 'proud', ry: 0.1});
      P.push({who: 'cadet', p: [-14.4, 0, 2.8], act: 'idle', expr: 'neutral', ry: 0.2}); // Marco stand-in (unverified)
      P.push({who: 'mikasa2', p: [-11.2, 0, 1.5], act: 'idle', expr: 'neutral', ry: Math.PI - 0.3});
      P.push({who: 'connie', p: [-15.8, 0, 1.6], act: 'idle', expr: 'happy', ry: Math.PI + 0.3});
      P.push({who: 'shadis', p: [-10.4, 0, 1.6], act: 'idle', expr: 'angry', ry: 0.5});
      break;
    case 'rank810': // ranks 8-10: Connie, Sasha, Krista/Historia
      P.push({who: 'connie', p: [-11.5, 0, 2.5], act: 'idle', expr: 'happy', ry: 0.15});
      P.push({who: 'sasha', p: [-13.0, 0, 2.2], act: 'idle', expr: 'happy', ry: 0.1});
      P.push({who: 'historia', p: [-14.5, 0, 2.5], act: 'idle', expr: 'neutral', ry: 0.2});
      P.push({who: 'ymir', p: [-11.8, 0, 1.6], act: 'idle', expr: 'neutral', ry: Math.PI - 0.3});
      P.push({who: 'armin2', p: [-16.8, 0, 1.8], act: 'idle', expr: 'worried', ry: Math.PI + 0.3});
      P.push({who: 'shadis', p: [-17.4, 0, 3.2], act: 'idle', expr: 'angry', ry: 0.5});
      break;
    case 'milestone': // result as milestone: group interactions (Part 06 friendships pattern)
      P.push({who: 'jean', p: [-14.8, 0, 2.6], ...seq(lf, [[0, 'present', 'proud'], [130, 'idle', 'proud']]), ry: 0.9, gaze: [-12.6, 1.2, 3.2]});
      P.push({who: 'eren2', p: [-12.6, 0, 3.2], ...seq(lf, [[0, 'idle', 'angry'], [120, 'present', 'angry']]), ry: -0.9, gaze: [-14.8, 1.2, 2.6]});
      P.push({who: 'connie', p: [-16.4, 0, 4.4], act: 'bounce', expr: 'happy', ry: 0.4});
      P.push({who: 'sasha', p: [-15.2, 0, 5.2], act: 'idle', expr: 'happy', ry: 0.2});
      P.push({who: 'mikasa2', p: [-11.4, 0, 4.8], act: 'idle', expr: 'neutral', ry: Math.PI - 0.3, gaze: [-12.6, 1.3, 3.2]});
      P.push({who: 'armin2', p: [-10.6, 0, 3.8], act: 'walk', expr: 'worried', ry: -0.9});
      P.push({who: 'reiner', p: [-17.6, 0, 2.2], act: 'idle', expr: 'neutral', ry: 0.8});
      P.push({who: 'bertholdt', p: [-18.4, 0, 3.6], act: 'idle', expr: 'neutral', ry: 0.6});
      P.push({who: 'annie', p: [-13.4, 0, 1.2], act: 'idle', expr: 'neutral', ry: 0.3});
      break;
    case 'choice': // branch choice ahead: trio + shadis facing the wall/gate direction
      P.push({who: 'eren2', p: [-13.0, 0, 3.2], act: 'idle', expr: 'worried', ry: Math.PI + 0.15, gaze: [-14, 3, -14]});
      P.push({who: 'mikasa2', p: [-11.8, 0, 3.9], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'armin2', p: [-11.6, 0, 1.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.15});
      P.push({who: 'shadis', p: [-15.6, 0, 1.4], act: 'idle', expr: 'angry', ry: 0.7});
      P.push({who: 'jean', p: [-10.6, 0, 4.6], act: 'idle', expr: 'proud', ry: Math.PI - 0.4});
      P.push({who: 'annie', p: [-16.8, 0, 1.2], act: 'idle', expr: 'neutral', ry: 0.3});
      break;
    case 'decision': // Eren pending decision CU (backs trio behind north)
      P.push({who: 'eren2', p: [-12.6, 0, 2.6], ...seq(lf, [[0, 'idle', 'worried'], [90, 'present', 'angry']]), gaze: [-16, 2, -6]});
      P.push({who: 'mikasa2', p: [-11.4, 0, 1.9], act: 'idle', expr: 'neutral', ry: 0.3});
      P.push({who: 'armin2', p: [-13.9, 0, 1.8], act: 'idle', expr: 'worried', ry: 0.4});
      break;
    case 'who': // wide group, focus on the composed cadet (Annie, as Part 05)
      P.push({who: 'annie', p: [-14.6, 0, 1.8], ...seq(lf, [[0, 'idle', 'neutral'], [150, 'lookSide', 'neutral']]), ry: 0.35});
      P.push({who: 'eren2', p: [-16.2, 0, 1.4], act: 'idle', expr: 'worried', ry: Math.PI - 0.5, gaze: [-14.6, 1.4, 1.8]});
      P.push({who: 'mikasa2', p: [-11.2, 0, 2.0], act: 'idle', expr: 'neutral', ry: Math.PI - 0.3, gaze: [-14.6, 1.4, 1.8]});
      P.push({who: 'armin2', p: [-13.8, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.2, gaze: [-14.6, 1.4, 1.8]});
      P.push({who: 'reiner', p: [-16.8, 0, 3.4], act: 'idle', expr: 'neutral', ry: Math.PI + 0.4});
      P.push({who: 'bertholdt', p: [-17.8, 0, 1.6], act: 'idle', expr: 'neutral', ry: Math.PI + 0.6});
      break;
    case 'cliff': // pullback over the training ground to Part 08
      P.push({who: 'annie', p: [-14.6, 0, 1.8], act: 'idle', expr: 'neutral', ry: 0.35});
      P.push({who: 'eren2', p: [-12.8, 0, 3.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.3});
      P.push({who: 'mikasa2', p: [-11.6, 0, 4.4], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'armin2', p: [-13.8, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI + 0.2});
      P.push({who: 'reiner', p: [-16.8, 0, 3.2], act: 'idle', expr: 'neutral', ry: Math.PI + 0.3});
      P.push({who: 'bertholdt', p: [-17.8, 0, 1.6], act: 'idle', expr: 'neutral', ry: Math.PI + 0.5});
      P.push({who: 'shadis', p: [-15.2, 0, 0.8], act: 'idle', expr: 'angry', ry: 0.8});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [] as CarP[], meters: [] as MeterP[], things: {}, clock: 12, nStoryCars: 0};
}
export const _v3 = null as unknown as V3;
export const _W = W;
