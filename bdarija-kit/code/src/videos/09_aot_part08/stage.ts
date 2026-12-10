// AoT Part 08 staging — after graduation: the three branches and the choices.
// Cadet-only looks (reused Parts 06-07). Watchers far-side/north per Parts 04-07 lessons.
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
    case 'choice_moment': // assembly after graduation: everyone must choose
      P.push({who: 'shadis', p: [-13.4, 0, 1.6], ...seq(lf, [[0, 'present', 'angry'], [120, 'idle', 'angry']]), ry: 0.1});
      P.push({who: 'eren2', p: [-13.2, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI + 0.2});
      P.push({who: 'mikasa2', p: [-12.0, 0, 4.2], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'armin2', p: [-14.4, 0, 4.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.15});
      P.push({who: 'jean', p: [-15.6, 0, 3.4], act: 'idle', expr: 'proud', ry: Math.PI + 0.3});
      P.push({who: 'reiner', p: [-10.8, 0, 3.4], act: 'idle', expr: 'neutral', ry: Math.PI - 0.1});
      P.push({who: 'bertholdt', p: [-17.0, 0, 5.8], act: 'idle', expr: 'neutral', ry: Math.PI + 0.25});
      P.push({who: 'annie', p: [-11.6, 0, 2.2], act: 'idle', expr: 'neutral', ry: Math.PI + 0.15});
      break;
    case 'branches_intro': // Shadis explains: three branches, group listening
      P.push({who: 'shadis', p: [-13.4, 0, 1.6], ...seq(lf, [[0, 'present', 'angry'], [150, 'talk', 'angry']]), ry: 0.1, gaze: [-13, 1.3, 5]});
      P.push({who: 'eren2', p: [-14.6, 0, 1.9], act: 'idle', expr: 'worried', ry: Math.PI + 0.2});
      P.push({who: 'mikasa2', p: [-11.2, 0, 2.2], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'armin2', p: [-12.2, 0, 1.7], act: 'idle', expr: 'worried', ry: Math.PI - 0.15});
      P.push({who: 'jean', p: [-10.4, 0, 1.6], act: 'idle', expr: 'proud', ry: Math.PI + 0.3});
      P.push({who: 'reiner', p: [-10.8, 0, 3.6], act: 'idle', expr: 'neutral', ry: Math.PI - 0.1});
      break;
    case 'police': // Military Police: top-ten eligible front group (interior districts)
      P.push({who: 'mikasa2', p: [-11.5, 0, 2.5], act: 'idle', expr: 'neutral', ry: 0.15});
      P.push({who: 'reiner', p: [-13.0, 0, 2.0], act: 'idle', expr: 'neutral', ry: 0.1});
      P.push({who: 'bertholdt', p: [-14.5, 0, 2.5], act: 'idle', expr: 'neutral', ry: 0.2});
      P.push({who: 'annie', p: [-16.0, 0, 2.0], act: 'idle', expr: 'neutral', ry: 0.15});
      P.push({who: 'eren2', p: [-12.4, 0, 5.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.3});
      P.push({who: 'jean', p: [-15.8, 0, 4.8], act: 'idle', expr: 'proud', ry: Math.PI + 0.3});
      P.push({who: 'shadis', p: [-18.4, 0, 1.6], act: 'idle', expr: 'angry', ry: 0.5});
      break;
    case 'garrison': // Garrison: cadets backs toward the wall they will defend
      P.push({who: 'eren2', p: [-13.0, 0, 5.2], act: 'idle', expr: 'worried', ry: Math.PI + 0.1, gaze: [0, 8, -14]});
      P.push({who: 'mikasa2', p: [-11.8, 0, 5.8], act: 'idle', expr: 'neutral', ry: Math.PI, gaze: [0, 8, -14]});
      P.push({who: 'armin2', p: [-14.2, 0, 5.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.1, gaze: [0, 8, -14]});
      P.push({who: 'reiner', p: [-12.4, 0, 6.6], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'bertholdt', p: [-15.0, 0, 6.6], act: 'idle', expr: 'neutral', ry: Math.PI + 0.15});
      P.push({who: 'shadis', p: [-16.8, 0, 4.8], act: 'idle', expr: 'angry', ry: Math.PI - 0.6});
      break;
    case 'survey': // Survey Corps: trio steps toward the beyond-the-walls direction
      P.push({who: 'eren2', p: [-13.0, 0, 4.6 - cl((lf - 40) / 220, 0, 1) * 1.2], ...seq(lf, [[0, 'walk', 'worried'], [150, 'present', 'angry']]), ry: Math.PI + 0.1, gaze: [-13, 3, -14]});
      P.push({who: 'mikasa2', p: [-11.8, 0, 5.2 - cl((lf - 70) / 220, 0, 1) * 1.2], act: 'walk', expr: 'neutral', ry: Math.PI});
      P.push({who: 'armin2', p: [-14.2, 0, 5.2 - cl((lf - 100) / 220, 0, 1) * 1.2], act: 'walk', expr: 'worried', ry: Math.PI - 0.1});
      P.push({who: 'jean', p: [-10.6, 0, 4.6], act: 'idle', expr: 'proud', ry: Math.PI - 0.5, gaze: [-13, 1.6, 4]});
      P.push({who: 'shadis', p: [-16.6, 0, 4.4], act: 'idle', expr: 'angry', ry: Math.PI - 0.4});
      break;
    case 'eren_choice': // Eren announces Survey Corps (CU present, determination)
      P.push({who: 'eren2', p: [-12.7, 0, 2.7], ...seq(lf, [[0, 'idle', 'worried'], [130, 'present', 'angry'], [300, 'idle', 'angry']]), gaze: 'cam'});
      P.push({who: 'mikasa2', p: [-11.6, 0, 1.8], act: 'idle', expr: 'neutral', ry: 0.4});
      P.push({who: 'armin2', p: [-14.0, 0, 1.8], act: 'idle', expr: 'worried', ry: -0.3});
      P.push({who: 'jean', p: [-16.6, 0, 1.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.4, gaze: [-12.7, 1.3, 2.7]});
      break;
    case 'mikasa_choice': // Mikasa chooses the same path (CU)
      P.push({who: 'mikasa2', p: [-12.8, 0, 2.6], ...seq(lf, [[0, 'idle', 'neutral'], [50, 'present', 'neutral']]), ry: 0.15, gaze: 'cam'});
      P.push({who: 'eren2', p: [-11.6, 0, 1.8], act: 'idle', expr: 'worried', ry: 0.5});
      P.push({who: 'armin2', p: [-14.1, 0, 1.9], act: 'idle', expr: 'worried', ry: -0.4});
      break;
    case 'armin_choice': // Armin: long dreamed of the outside world
      P.push({who: 'armin2', p: [-12.8, 0, 2.6], ...seq(lf, [[0, 'lookSide', 'worried'], [70, 'present', 'worried']]), gaze: [-13, 2.5, -12]});
      P.push({who: 'mikasa2', p: [-11.5, 0, 1.8], act: 'idle', expr: 'neutral', ry: 0.4});
      P.push({who: 'eren2', p: [-14.0, 0, 1.8], act: 'idle', expr: 'worried', ry: -0.4});
      break;
    case 'jean_choice': // Jean: MP safer path, then reconsiders (body language only, no invented speech)
      P.push({who: 'jean', p: [-13.0, 0, 2.7], ...seq(lf, [[0, 'idle', 'proud'], [110, 'lookSide', 'worried'], [200, 'present', 'angry']]), gaze: [-13, 1.5, 6]});
      P.push({who: 'eren2', p: [-11.7, 0, 1.8], act: 'idle', expr: 'worried', ry: 0.5, gaze: [-13, 1.3, 2.7]});
      P.push({who: 'mikasa2', p: [-14.3, 0, 1.8], act: 'idle', expr: 'neutral', ry: -0.5, gaze: [-13, 1.3, 2.7]});
      P.push({who: 'armin2', p: [-12.4, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI});
      break;
    case 'newlife': // new life begins: group interactions across the yard (Part 07 pattern)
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
    case 'ready_q': // whisper question: trio backs toward the wall/beyond
      P.push({who: 'eren2', p: [-13.2, 0, 4.4], act: 'idle', expr: 'worried', ry: Math.PI + 0.1, gaze: [-13, 4, -14]});
      P.push({who: 'mikasa2', p: [-12.0, 0, 5.0], act: 'idle', expr: 'neutral', ry: Math.PI, gaze: [-13, 4, -14]});
      P.push({who: 'armin2', p: [-14.4, 0, 5.0], act: 'idle', expr: 'worried', ry: Math.PI - 0.1, gaze: [-13, 4, -14]});
      P.push({who: 'annie', p: [-15.4, 0, 3.4], act: 'idle', expr: 'neutral', ry: Math.PI + 0.3});
      P.push({who: 'shadis', p: [-16.6, 0, 4.6], act: 'idle', expr: 'angry', ry: Math.PI - 0.5});
      break;
    case 'cliff': // pullback: group + training ground to Part 09
      P.push({who: 'annie', p: [-14.6, 0, 1.8], act: 'idle', expr: 'neutral', ry: 0.35});
      P.push({who: 'eren2', p: [-12.8, 0, 3.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.3});
      P.push({who: 'mikasa2', p: [-11.6, 0, 4.4], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'armin2', p: [-13.8, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI + 0.2});
      P.push({who: 'reiner', p: [-16.8, 0, 3.2], act: 'idle', expr: 'neutral', ry: Math.PI + 0.3});
      P.push({who: 'bertholdt', p: [-17.8, 0, 1.6], act: 'idle', expr: 'neutral', ry: Math.PI + 0.5});
      P.push({who: 'shadis', p: [-15.2, 0, 0.8], act: 'idle', expr: 'angry', ry: 0.8});
      P.push({who: 'jean', p: [-10.8, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.4});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [] as CarP[], meters: [] as MeterP[], things: {}, clock: 12, nStoryCars: 0};
}
export const _v3 = null as unknown as V3;
export const _W = W;
