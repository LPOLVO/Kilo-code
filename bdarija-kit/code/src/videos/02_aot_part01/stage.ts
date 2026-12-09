// AoT Part 01 staging — identity warp (old frame = real frame). Wall/gate at z=-14, market street around z=5..9.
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
  const drift = (x0: number, amp: number, speed: number) => x0 + Math.sin(lf / 30 * speed) * amp;
  switch (s.name) {
    case 'hook':
      P.push({who: 'woman', p: [-1.8, 0, 6.2], ...seq(lf, [[0, 'idle', 'neutral'], [120, 'talk', 'worried']])});
      P.push({who: 'man', p: [1.6, 0, 6.6], act: 'idle', expr: 'neutral'});
      P.push({who: 'kid', p: [0.2, 0, 7.4], act: 'idle', expr: 'happy'});
      break;
    case 'titans': break; // empty world outside the wall — camera on the wall itself
    case 'walls': break;  // aerial of the three walls, no people
    case 'life':
      P.push({who: 'woman', p: [drift(-2.6, 1.6, 0.5), 0, 5.6], act: 'walk', expr: 'happy', ry: 0.4});
      P.push({who: 'man', p: [drift(2.4, 1.8, 0.42), 0, 6.4], act: 'walk', expr: 'neutral', ry: -0.4});
      P.push({who: 'kid', p: [drift(0.4, 2.2, 0.7), 0, 7.6], act: 'walk', expr: 'happy', ry: 0.8});
      P.push({who: 'shopper', p: [-4.6, 0, 3.9], ...seq(lf, [[0, 'idle', 'smug'], [150, 'talk', 'happy']]), ry: 0.5});
      P.push({who: 'baker', p: [4.3, 0, 4.8], act: 'idle', expr: 'happy', ry: -0.5});
      P.push({who: 'oldman', p: [1.2, 0, 8.4], act: 'walk', expr: 'neutral', ry: 0.2});
      break;
    case 'colossal': // civilians near the gate, faces turned to the wall as the Titan rises
      P.push({who: 'woman', p: [-2.2, 0, -4.5], act: 'idle', expr: 'surprised', ry: Math.PI, gaze: [2, 11, -17]});
      P.push({who: 'man', p: [2.6, 0, -3.8], ...seq(lf, [[0, 'idle', 'worried'], [90, 'point', 'surprised']]), ry: Math.PI, gaze: [2, 11, -17]});
      P.push({who: 'kid', p: [0.3, 0, -3.2], act: 'idle', expr: 'worried', ry: Math.PI, gaze: [2, 11, -17]});
      break;
    case 'breach': // impact then flight toward the camera (+z)
      P.push({who: 'woman', p: [-2.2, 0, -4.5 + cl((lf - 12) / 90, 0, 1) * 6], act: 'walk', expr: 'surprised', ry: 0.2});
      P.push({who: 'man', p: [2.6, 0, -3.8 + cl((lf - 4) / 80, 0, 1) * 6.5], act: 'walk', expr: 'worried', ry: -0.2});
      P.push({who: 'kid', p: [0.3, 0, -3.2 + cl((lf - 18) / 90, 0, 1) * 5.5], act: 'walk', expr: 'surprised', ry: 0.1});
      break;
    case 'chaos': // crowd fleeing through the market street
      P.push({who: 'woman', p: [-2.8 + cl(lf / 150, 0, 1) * 1.2, 0, -1 + cl((lf - 10) / 140, 0, 1) * 8], act: 'walk', expr: 'surprised', ry: 0.3});
      P.push({who: 'man', p: [2.4, 0, -0.5 + cl((lf - 20) / 135, 0, 1) * 8.5], act: 'walk', expr: 'worried', ry: -0.3});
      P.push({who: 'kid', p: [0.1, 0, 0.5 + cl((lf - 30) / 130, 0, 1) * 7.5], act: 'walk', expr: 'surprised', ry: 0.15});
      P.push({who: 'shopper', p: [-4.0, 0, 1.5 + cl((lf - 40) / 120, 0, 1) * 6], act: 'walk', expr: 'worried', ry: 0.5});
      P.push({who: 'cop', p: [3.8, 0, 1.0 + cl((lf - 15) / 130, 0, 1) * 7], act: 'walk', expr: 'neutral', ry: -0.5});
      P.push({who: 'oldman', p: [-1.2, 0, 2.5 + cl((lf - 50) / 110, 0, 1) * 4], act: 'walk', expr: 'worried', ry: 0.4});
      P.push({who: 'baker', p: [1.4, 0, 3.0 + cl((lf - 35) / 115, 0, 1) * 5], act: 'walk', expr: 'surprised', ry: -0.2});
      break;
    case 'kids': // introduction: Eren / Mikasa / Armin (child designs from the supplied references)
      P.push({who: 'eren', p: [-1.1, 0, 5.4], ...seq(lf, [[0, 'idle', 'worried'], [100, 'present', 'surprised']]), gaze: 'cam'});
      P.push({who: 'mikasa', p: [0, 0, 5.9], ...seq(lf, [[0, 'idle', 'worried'], [150, 'present', 'neutral']]), gaze: 'cam', ry: 0});
      P.push({who: 'armin', p: [1.1, 0, 5.4], ...seq(lf, [[0, 'idle', 'worried'], [190, 'present', 'worried']]), gaze: 'cam'});
      break;
    case 'final': // backs to camera, looking at what remains of the wall
      P.push({who: 'eren', p: [-1.0, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI});
      P.push({who: 'mikasa', p: [0, 0, 5.1], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'armin', p: [1.0, 0, 4.6], act: 'idle', expr: 'worried', ry: Math.PI});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [] as CarP[], meters: [] as MeterP[], things: {}, clock: 12, nStoryCars: 0};
}
export const _v3 = null as unknown as V3;
