// AoT Part 02 staging — identity warp. Geography continues Part 01: breached outer gate (x=0,z=-14),
// Yeager home (x=-6.5,z=-5.5), inner gate (x=17,z=-14), evacuation canal/quay (z=10..16).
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
  const run = (x: number, z: number, delay: number, dist: number) => z + cl((lf - delay) / 130, 0, 1) * dist;
  switch (s.name) {
    case 'aftermath':
      P.push({who: 'woman', p: [-2.6, 0, run(-2.6, -3, 0, 7)], act: 'walk', expr: 'surprised', ry: 0.25});
      P.push({who: 'man', p: [2.2, 0, run(2.2, -2, 15, 7.5)], act: 'walk', expr: 'worried', ry: -0.2});
      P.push({who: 'kid', p: [0.4, 0, run(0.4, -1, 30, 6.5)], act: 'walk', expr: 'surprised', ry: 0.1});
      P.push({who: 'shopper', p: [-4.4, 0, run(-4.4, 0, 20, 6)], act: 'walk', expr: 'worried', ry: 0.4});
      P.push({who: 'baker', p: [4.5, 0, run(4.5, 0.5, 40, 6)], act: 'walk', expr: 'surprised', ry: -0.4});
      P.push({who: 'oldman', p: [-1.2, 0, run(-1.2, 2, 50, 5)], act: 'walk', expr: 'worried', ry: 0.3});
      P.push({who: 'teacher', p: [1.4, 0, run(1.4, 2.5, 35, 5.5)], act: 'walk', expr: 'worried', ry: -0.15, basket: true});
      P.push({who: 'grandma', p: [3.4, 0, run(3.4, 3.5, 60, 4)], act: 'walk', expr: 'worried', ry: -0.3});
      break;
    case 'enter':
      P.push({who: 'eren', p: [-1.2 + cl((lf - 40) / 160, 0, 1) * 2.4, 0, 4.6], act: 'walk', expr: 'worried', ry: 0.5, gaze: [-3, 1.5, -10]});
      P.push({who: 'mikasa', p: [0.2 + cl((lf - 55) / 160, 0, 1) * 2.2, 0, 5.4], act: 'walk', expr: 'worried', ry: 0.4, gaze: [-3, 1.5, -10]});
      P.push({who: 'armin', p: [1.5 + cl((lf - 70) / 160, 0, 1) * 2.0, 0, 4.8], act: 'walk', expr: 'worried', ry: 0.45, gaze: [-3, 1.5, -10]});
      P.push({who: 'woman', p: [-3.6, 0, run(-3.6, -1, 10, 8)], act: 'walk', expr: 'surprised', ry: 0.2});
      P.push({who: 'man', p: [4.6, 0, run(4.6, -0.5, 25, 8)], act: 'walk', expr: 'worried', ry: -0.25});
      P.push({who: 'kid', p: [-0.8, 0, run(-0.8, 1, 45, 7)], act: 'walk', expr: 'surprised', ry: 0.15});
      P.push({who: 'shopper', p: [-5.2, 0, run(-5.2, 2, 30, 6.5)], act: 'walk', expr: 'worried', ry: 0.35, basket: true});
      P.push({who: 'cop', p: [5.0, 0, run(5.0, 1.5, 15, 7)], act: 'walk', expr: 'neutral', ry: -0.3});
      P.push({who: 'oldman', p: [-2.4, 0, run(-2.4, 3.4, 70, 5)], act: 'walk', expr: 'worried', ry: 0.3});
      break;
    case 'home':
      P.push({who: 'carla', p: [-6.5, 0, -2.55], sit: true, act: 'idle', expr: 'worried', ry: 0.25, gaze: [-6.5, 1, -1]});
      P.push({who: 'eren', p: [-5.5, 0, -1.3 + cl((lf - 60) / 60, 0, 1) * -0.5], ...seq(lf, [[0, 'walk', 'surprised'], [60, 'idle', 'worried']]), ry: Math.PI + 0.4});
      P.push({who: 'mikasa', p: [-7.6, 0, -1.2 + cl((lf - 75) / 60, 0, 1) * -0.5], ...seq(lf, [[0, 'walk', 'worried'], [70, 'idle', 'worried']]), ry: Math.PI - 0.4});
      P.push({who: 'woman', p: [3.5, 0, run(3.5, 0, 0, 7)], act: 'walk', expr: 'worried', ry: -0.3, basket: true});
      P.push({who: 'man', p: [5.2, 0, run(5.2, 1, 25, 7)], act: 'walk', expr: 'neutral', ry: -0.2});
      break;
    case 'carla':
      P.push({who: 'carla', p: [-6.5, 0, -2.55], sit: true, ...seq(lf, [[0, 'idle', 'worried'], [70, 'talk', 'sad']]), ry: 0.25, gaze: [-6.5, 1, -1]});
      P.push({who: 'eren', p: [-5.9, 0, -1.9], ...seq(lf, [[0, 'idle', 'surprised'], [35, 'push', 'worried']]), ry: Math.PI + 0.5});
      P.push({who: 'mikasa', p: [-7.2, 0, -1.9], ...seq(lf, [[0, 'idle', 'worried'], [45, 'push', 'sad']]), ry: Math.PI - 0.5});
      break;
    case 'hannes':
      P.push({who: 'carla', p: [-6.5, 0, -2.55], sit: true, act: 'idle', expr: 'sad', ry: 0.25, gaze: [-4, 1.2, -2]});
      P.push({who: 'hannes', p: [5.5 - cl(lf / 115, 0, 1) * 9.3, 0, -1.5], ...seq(lf, [[0, 'walk', 'worried'], [118, 'idle', 'worried']]), ry: lf < 118 ? -Math.PI / 2 : Math.PI * 0.85, gaze: [-6.5, 1.2, -2.5]});
      P.push({who: 'eren', p: [-5.6, 0, -1.6], ...seq(lf, [[0, 'idle', 'worried'], [135, 'point', 'surprised']]), ry: -0.7, gaze: [-6.5, 1, -2.5]});
      P.push({who: 'mikasa', p: [-7.3, 0, -1.7], act: 'idle', expr: 'sad', ry: 0.7, gaze: [-6.5, 1, -2.5]});
      break;
    case 'escape': {
      const hx = -4.6 + cl(lf / 170, 0, 1) * 3.4, hz = -1.7 + cl(lf / 170, 0, 1) * 9.5;
      P.push({who: 'hannes', p: [hx, 0, hz], act: 'walk', expr: 'worried', ry: 0.35});
      P.push({who: 'eren', p: [hx - 0.5, 0.34, hz + 0.55], sit: true, act: 'slump', expr: 'surprised', ry: 0.35, gaze: [-6.5, 1.5, -4]});
      P.push({who: 'mikasa', p: [hx + 0.5, 0.34, hz + 0.55], sit: true, act: 'slump', expr: 'sad', ry: 0.35});
      P.push({who: 'woman', p: [2.8, 0, run(2.8, -1, 20, 9)], act: 'walk', expr: 'surprised', ry: -0.2});
      P.push({who: 'man', p: [4.6, 0, run(4.6, 0, 40, 9)], act: 'walk', expr: 'worried', ry: -0.3});
      P.push({who: 'kid', p: [-1.5, 0, run(-1.5, 1, 30, 8)], act: 'walk', expr: 'worried', ry: 0.2});
      P.push({who: 'cop', p: [1.2, 0, run(1.2, 2, 55, 7)], act: 'walk', expr: 'neutral', ry: 0});
      break; }
    case 'armin': {
      const hx = -1.2 + cl(lf / 240, 0, 1) * 2.2, hz = 7.8 + cl(lf / 240, 0, 1) * 2.2;
      P.push({who: 'hannes', p: [hx, 0, hz], act: 'walk', expr: 'worried', ry: 0.3});
      P.push({who: 'eren', p: [hx - 0.5, 0.34, hz + 0.55], sit: true, act: 'slump', expr: 'surprised', ry: -0.9, gaze: [-6.5, 1.5, -5]});
      P.push({who: 'mikasa', p: [hx + 0.5, 0.34, hz + 0.55], sit: true, act: 'slump', expr: 'sad', ry: 0.3});
      P.push({who: 'armin', p: [4.6, 0, 10.2], act: 'idle', expr: 'worried', ry: 2.6, gaze: [-2, 2, -12]});
      P.push({who: 'woman', p: [3.4, 0, 9.2 + cl((lf - 60) / 180, 0, 1) * 1.5], act: 'walk', expr: 'worried', ry: 0.5, basket: true});
      P.push({who: 'man', p: [6.2, 0, 8.9 + cl((lf - 90) / 180, 0, 1) * 0.6], act: 'walk', expr: 'neutral', ry: 0.4});
      P.push({who: 'kid', p: [5.4, 0, 11.2], act: 'idle', expr: 'worried', ry: 2.4});
      P.push({who: 'teacher', p: [6.9, 0, 10.9], act: 'idle', expr: 'sad', ry: 2.8});
      P.push({who: 'shopper', p: [2.2, 0, 10.0], act: 'idle', expr: 'worried', ry: 2.5});
      break; }
    case 'evac': {
      const w = (dx: number, dz: number, d0: number) => [dx + cl((lf - d0) / 200, 0, 1) * 2.5, 0, dz + cl((lf - d0) / 200, 0, 1) * 3] as V3;
      P.push({who: 'hannes', p: w(-1, 8.6, 0), act: 'walk', expr: 'worried', ry: 0.5});
      P.push({who: 'eren', p: w(-1.9, 9.3, 8), act: 'walk', expr: 'worried', ry: 0.5});
      P.push({who: 'mikasa', p: w(-0.2, 9.4, 15), act: 'walk', expr: 'sad', ry: 0.5});
      P.push({who: 'armin', p: w(3.6, 9.8, 20), act: 'walk', expr: 'worried', ry: 0.5});
      P.push({who: 'woman', p: w(-4.2, 8.2, 10), act: 'walk', expr: 'worried', ry: 0.4, basket: true});
      P.push({who: 'man', p: w(1.8, 8.8, 25), act: 'walk', expr: 'neutral', ry: 0.45});
      P.push({who: 'kid', p: w(5.2, 9.2, 30), act: 'walk', expr: 'worried', ry: 0.5});
      P.push({who: 'shopper', p: w(-5.6, 9.6, 35), act: 'walk', expr: 'sad', ry: 0.4, basket: true});
      P.push({who: 'teacher', p: w(2.8, 10.4, 40), act: 'walk', expr: 'sad', ry: 0.5});
      P.push({who: 'oldman', p: w(-3.0, 10.6, 45), act: 'walk', expr: 'worried', ry: 0.45});
      P.push({who: 'baker', p: w(6.4, 10.2, 18), act: 'walk', expr: 'worried', ry: 0.5, basket: true});
      P.push({who: 'cop', p: w(0.6, 11.0, 50), act: 'walk', expr: 'neutral', ry: 0.5});
      P.push({who: 'grandma', p: w(-6.6, 10.8, 55), act: 'walk', expr: 'sad', ry: 0.4});
      break; }
    case 'defense': case 'reveal':
      P.push({who: 'cop', p: [15.2, 0, -7.5], act: 'idle', expr: 'worried', ry: Math.PI, gaze: [17, 12, -17]});
      P.push({who: 'man', p: [18.8, 0, -7.0], ...seq(lf, [[0, 'idle', 'worried'], [120, 'point', 'surprised']]), ry: Math.PI, gaze: [17, 12, -17]});
      P.push({who: 'woman', p: [16.8, 0, -5.8], act: 'idle', expr: 'surprised', ry: Math.PI - 0.3, gaze: [17, 12, -17]});
      P.push({who: 'oldman', p: [20.0, 0, -6.2], act: 'idle', expr: 'worried', ry: Math.PI + 0.3});
      break;
    case 'innerbreach':
      P.push({who: 'cop', p: [15.2, 0, -7.5 + cl(lf / 70, 0, 1) * 1.6], act: 'walk', expr: 'surprised', ry: 0.2});
      P.push({who: 'man', p: [18.8, 0, -7.0 + cl(lf / 70, 0, 1) * 1.8], act: 'walk', expr: 'surprised', ry: -0.2});
      P.push({who: 'woman', p: [16.8, 0, -5.8 + cl(lf / 70, 0, 1) * 2.2], act: 'walk', expr: 'surprised', ry: 0});
      P.push({who: 'oldman', p: [20.0, 0, -6.2 + cl(lf / 70, 0, 1) * 1.4], act: 'walk', expr: 'worried', ry: 0.3});
      break;
    case 'cliff':
      P.push({who: 'eren', p: [-1.6, 0, 6.2], act: 'idle', expr: 'worried', ry: Math.PI});
      P.push({who: 'mikasa', p: [-0.4, 0, 6.8], act: 'idle', expr: 'sad', ry: Math.PI});
      P.push({who: 'armin', p: [0.8, 0, 6.2], act: 'idle', expr: 'worried', ry: Math.PI});
      P.push({who: 'hannes', p: [-2.8, 0, 6.6], act: 'idle', expr: 'worried', ry: Math.PI});
      P.push({who: 'woman', p: [2.2, 0, 6.6], act: 'idle', expr: 'surprised', ry: Math.PI});
      P.push({who: 'man', p: [3.4, 0, 7.2], act: 'idle', expr: 'worried', ry: Math.PI});
      P.push({who: 'kid', p: [1.6, 0, 7.4], act: 'idle', expr: 'worried', ry: Math.PI});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [] as CarP[], meters: [] as MeterP[], things: {}, clock: 12, nStoryCars: 0};
}
export const _v3 = null as unknown as V3;
export const _W = W;
