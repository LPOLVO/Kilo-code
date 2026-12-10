// AoT Part 06 staging — cadet-only, same training ground. Watcher rule (Parts 04-05):
// decide camera azimuth first; non-subjects go FAR side (north of subjects for south cameras).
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
  const run = (z: number, delay: number, dist: number) => z + cl((lf - delay) / 140, 0, 1) * dist;
  switch (s.name) {
    case 'success': // Eren at the pole after his first success (Part 05 ending positions, passed gates)
      P.push({who: 'eren2', p: [-12.5, 0, 0.8], ...seq(lf, [[0, 'idle', 'worried'], [70, 'present', 'neutral']]), ry: 0.15, gaze: 'cam'});
      P.push({who: 'mikasa2', p: [-17.8, 0, 5.0], act: 'idle', expr: 'neutral', ry: Math.PI - 0.7, gaze: [-12.5, 1.5, 0.8]});
      P.push({who: 'armin2', p: [-18.6, 0, 4.2], act: 'present', expr: 'happy', ry: Math.PI - 0.6, gaze: [-12.5, 1.5, 0.8]});
      P.push({who: 'shadis', p: [-14.2, 0, 2.2], act: 'idle', expr: 'angry', ry: Math.PI + 0.7, gaze: [-12.5, 1.5, 0.8]});
      break;
    case 'journey': { // wide: cadets preparing across the yard
      const w = (dx: number, dz: number, d0: number) => [dx + cl((lf - d0) / 90, 0, 1) * -2.0, 0, dz + cl((lf - d0) / 90, 0, 1) * 1.2] as V3;
      P.push({who: 'cadet', p: w(-11, 4.5, 0), act: 'walk', expr: 'neutral', ry: -1.1});
      P.push({who: 'cadet', p: w(-14.5, 5.5, 12), act: 'walk', expr: 'worried', ry: -1.0});
      P.push({who: 'eren2', p: w(-12.8, 3.4, 6), act: 'walk', expr: 'worried', ry: -1.15});
      P.push({who: 'mikasa2', p: w(-15.8, 4.8, 18), act: 'walk', expr: 'neutral', ry: -1.1});
      P.push({who: 'armin2', p: w(-10.4, 5.6, 24), act: 'walk', expr: 'worried', ry: -1.05});
      P.push({who: 'shadis', p: [-13.5, 0, 1.8], act: 'idle', expr: 'angry', ry: 0.6});
      break; }
    case 'corps': // the 104th together: full named group in formation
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
      P.push({who: 'cadet', p: [-12.8, 0, 6.2], act: 'present', expr: 'neutral', ry: 0.2});
      break;
    case 'discipline': // small coordinated groups: rope pairs at rig, trio observing south
      P.push({who: 'cadet', p: [-15.4, 0, 0.6], ...seq(lf, [[0, 'pull', 'neutral'], [150, 'idle', 'neutral']]), ry: Math.PI - 0.4});
      P.push({who: 'cadet', p: [-14.2, 0, 2.2], ...seq(lf, [[0, 'pull', 'worried'], [170, 'idle', 'worried']]), ry: Math.PI + 0.3});
      P.push({who: 'cadet', p: [-16.8, 0, 1.4], act: 'pull', expr: 'neutral', ry: Math.PI - 0.2});
      P.push({who: 'eren2', p: [-12.2, 0, 3.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.5, gaze: [-15, 1.5, 0]});
      P.push({who: 'mikasa2', p: [-11.0, 0, 4.6], act: 'idle', expr: 'neutral', ry: Math.PI - 0.4});
      P.push({who: 'armin2', p: [-13.6, 0, 4.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.6});
      P.push({who: 'jean', p: [-10.2, 0, 3.6], act: 'walk', expr: 'proud', ry: -0.9});
      break;
    case 'mikasa': // Mikasa among the strongest at the ropes (Part 05 pattern)
      P.push({who: 'mikasa2', p: [-15.0, 0, 0.9], ...seq(lf, [[0, 'pull', 'neutral'], [90, 'idle', 'neutral']]), ry: Math.PI - 0.3, gaze: 'cam'});
      P.push({who: 'eren2', p: [-12.6, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.6, gaze: [-15, 1.4, 0.9]});
      P.push({who: 'armin2', p: [-13.8, 0, 4.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.5, gaze: [-15, 1.4, 0.9]});
      break;
    case 'armin': // Armin analyzing (Part 05 pattern)
      P.push({who: 'armin2', p: [-12.8, 0, 2.8], ...seq(lf, [[0, 'lookSide', 'worried'], [80, 'think', 'worried']]), ry: Math.PI - 0.8, gaze: [-15, 1.4, 0.9]});
      P.push({who: 'mikasa2', p: [-10.6, 0, 1.8], act: 'idle', expr: 'neutral', ry: Math.PI - 0.4});
      P.push({who: 'eren2', p: [-14.3, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.7, gaze: [-15, 1.4, 0.9]});
      P.push({who: 'cadet', p: [-16.4, 0, 1.4], act: 'pull', expr: 'neutral', ry: Math.PI - 0.3});
      break;
    case 'eren': // Eren refuses to give up at the second rope (Part 05 final pattern)
      P.push({who: 'eren2', p: [-14.2, 0, 0.9], ...seq(lf, [[0, 'pull', 'angry'], [90, 'idle', 'worried']]), ry: Math.PI - 0.3, gaze: 'cam'});
      P.push({who: 'mikasa2', p: [-17.8, 0, 1.6], act: 'idle', expr: 'neutral', ry: Math.PI - 0.5, gaze: [-14.2, 1.3, 0.9]});
      P.push({who: 'armin2', p: [-17.4, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI + 0.5, gaze: [-14.2, 1.3, 0.9]});
      break;
    case 'jean': // Jean intro: confident among cadets (watchers north)
      P.push({who: 'jean', p: [-13.2, 0, 2.8], ...seq(lf, [[0, 'idle', 'proud'], [80, 'present', 'proud']]), ry: 0.2, gaze: 'cam'});
      P.push({who: 'eren2', p: [-14.6, 0, 1.7], act: 'idle', expr: 'worried', ry: 0.5});
      P.push({who: 'mikasa2', p: [-11.8, 0, 1.6], act: 'idle', expr: 'neutral', ry: -0.2});
      P.push({who: 'cadet', p: [-12.0, 0, 4.6], act: 'idle', expr: 'neutral', ry: Math.PI + 0.3});
      P.push({who: 'cadet', p: [-15.4, 0, 4.4], act: 'idle', expr: 'worried', ry: Math.PI - 0.3});
      break;
    case 'connie': // Connie light, energetic moment
      P.push({who: 'connie', p: [-13.2, 0, 2.8], ...seq(lf, [[0, 'bounce', 'happy'], [90, 'idle', 'happy']]), ry: 0.2, gaze: 'cam'});
      P.push({who: 'jean', p: [-14.6, 0, 1.8], act: 'idle', expr: 'proud', ry: 0.5});
      P.push({who: 'sasha', p: [-11.8, 0, 1.7], act: 'idle', expr: 'happy', ry: -0.2});
      P.push({who: 'cadet', p: [-12.2, 0, 4.6], act: 'idle', expr: 'neutral', ry: Math.PI + 0.3});
      break;
    case 'sasha': // Sasha lighthearted (natural, no invented food scene)
      P.push({who: 'sasha', p: [-13.2, 0, 2.8], ...seq(lf, [[0, 'present', 'happy'], [90, 'idle', 'happy']]), ry: 0.2, turn: 0.2, gaze: 'cam'});
      P.push({who: 'connie', p: [-14.6, 0, 1.8], act: 'bounce', expr: 'happy', ry: 0.5});
      P.push({who: 'jean', p: [-11.8, 0, 1.7], act: 'idle', expr: 'neutral', ry: -0.2});
      P.push({who: 'cadet', p: [-15.0, 0, 4.4], act: 'idle', expr: 'neutral', ry: Math.PI - 0.3});
      break;
    case 'girls': // Annie, Historia, Ymir introduced (Part 05 mysterious pattern + 2)
      P.push({who: 'annie', p: [-15.2, 0, 0.9], ...seq(lf, [[0, 'idle', 'neutral'], [110, 'present', 'neutral']]), ry: Math.PI - 0.25, gaze: [-11, 1.3, 3.5]});
      P.push({who: 'historia', p: [-13.8, 0, 2.4], act: 'idle', expr: 'neutral', ry: Math.PI - 0.5, gaze: [-15.2, 1.4, 0.9]});
      P.push({who: 'ymir', p: [-16.6, 0, 2.6], act: 'idle', expr: 'neutral', ry: Math.PI + 0.4, gaze: [-15.2, 1.4, 0.9]});
      P.push({who: 'eren2', p: [-17.6, 0, 3.2], act: 'idle', expr: 'surprised', ry: Math.PI - 0.7, gaze: [-15.2, 1.4, 0.9]});
      P.push({who: 'mikasa2', p: [-17.8, 0, 1.8], act: 'idle', expr: 'neutral', ry: Math.PI - 0.5, gaze: [-15.2, 1.4, 0.9]});
      P.push({who: 'armin2', p: [-18.4, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.8, gaze: [-15.2, 1.4, 0.9]});
      break;
    case 'reiner': // Reiner intro: strong, calm, trusted (low-angle MS)
      P.push({who: 'reiner', p: [-14.4, 0, 2.0], ...seq(lf, [[0, 'idle', 'neutral'], [110, 'present', 'neutral']]), ry: 0.15, gaze: 'cam'});
      P.push({who: 'bertholdt', p: [-16.2, 0, 3.2], act: 'idle', expr: 'neutral', ry: 0.4, gaze: [-14.4, 1.4, 2.0]});
      P.push({who: 'eren2', p: [-12.6, 0, 3.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.6, gaze: [-14.4, 1.4, 2.0]});
      P.push({who: 'mikasa2', p: [-11.4, 0, 2.4], act: 'idle', expr: 'neutral', ry: Math.PI - 0.5, gaze: [-14.4, 1.4, 2.0]});
      break;
    case 'bertholdt': // Bertholdt intro: tall, reserved
      P.push({who: 'bertholdt', p: [-14.4, 0, 2.0], ...seq(lf, [[0, 'idle', 'neutral'], [110, 'lookSide', 'neutral']]), ry: 0.15, gaze: [-11, 1.3, 3.5]});
      P.push({who: 'reiner', p: [-12.8, 0, 2.8], act: 'idle', expr: 'neutral', ry: Math.PI - 0.4, gaze: [-14.4, 1.5, 2.0]});
      P.push({who: 'eren2', p: [-16.2, 0, 3.4], act: 'idle', expr: 'worried', ry: Math.PI + 0.5, gaze: [-14.4, 1.5, 2.0]});
      P.push({who: 'cadet', p: [-11.6, 0, 4.4], act: 'idle', expr: 'neutral', ry: Math.PI - 0.3});
      break;
    case 'friendships': // friendships/rivalries across the yard (small groups)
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
    case 'who': // wide group, slow focus on one composed cadet (Annie; identity as Part 05)
      P.push({who: 'annie', p: [-14.6, 0, 1.8], ...seq(lf, [[0, 'idle', 'neutral'], [150, 'lookSide', 'neutral']]), ry: 0.35});
      P.push({who: 'eren2', p: [-12.6, 0, 3.8], act: 'idle', expr: 'worried', ry: Math.PI - 0.5, gaze: [-14.6, 1.4, 1.8]});
      P.push({who: 'mikasa2', p: [-11.4, 0, 4.4], act: 'idle', expr: 'neutral', ry: Math.PI - 0.3, gaze: [-14.6, 1.4, 1.8]});
      P.push({who: 'armin2', p: [-13.8, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI - 0.2, gaze: [-14.6, 1.4, 1.8]});
      P.push({who: 'reiner', p: [-16.8, 0, 3.4], act: 'idle', expr: 'neutral', ry: Math.PI + 0.4});
      P.push({who: 'bertholdt', p: [-17.8, 0, 1.6], act: 'idle', expr: 'neutral', ry: Math.PI + 0.6});
      break;
    case 'cliff': // pullback over the training ground (Part 05 cliff pattern, group)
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
