// AoT Part 03 staging — identity warp (old frame = real frame).
// Geography (one set): breached inner gate x=17,z=-14 · outer gate x=0 · refugee camp centre (tents x±5..9)
// · training ground left (rig x=-16, harness pole x=-12.5, barracks x=-17,z=-10).
// CHILD looks before the passage-of-time swap (~53.5s inside 'time'), CADET looks only after.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {Who} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  const run = (z: number, delay: number, dist: number) => z + cl((lf - delay) / 140, 0, 1) * dist;
  const cadetPhase = f / 30 >= 53.54;
  switch (s.name) {
    case 'aftermath': // backs to the breached inner gate, Armored silhouette inside it
      P.push({who: 'cop', p: [15.0, 0, -6.5], act: 'idle', expr: 'worried', ry: Math.PI, gaze: [17, 12, -17]});
      P.push({who: 'woman', p: [18.6, 0, -6.0], act: 'idle', expr: 'surprised', ry: Math.PI - 0.3, gaze: [17, 12, -17]});
      P.push({who: 'man', p: [20.0, 0, -5.4], ...seq(lf, [[0, 'idle', 'worried'], [80, 'point', 'surprised']]), ry: Math.PI + 0.25, gaze: [17, 12, -17]});
      P.push({who: 'kid', p: [16.6, 0, -4.6], act: 'idle', expr: 'worried', ry: Math.PI});
      break;
    case 'loss': // wide: Maria lost, people streaming away from the gate line
      P.push({who: 'woman', p: [-2.6, 0, run(-3, 0, 7)], act: 'walk', expr: 'surprised', ry: 0.25, basket: true});
      P.push({who: 'man', p: [2.2, 0, run(-2, 15, 7.5)], act: 'walk', expr: 'worried', ry: -0.2});
      P.push({who: 'kid', p: [0.4, 0, run(-1, 30, 6.5)], act: 'walk', expr: 'surprised', ry: 0.1});
      P.push({who: 'shopper', p: [-4.4, 0, run(0, 20, 6)], act: 'walk', expr: 'worried', ry: 0.4, basket: true});
      P.push({who: 'oldman', p: [-1.2, 0, run(2, 50, 5)], act: 'walk', expr: 'worried', ry: 0.3});
      P.push({who: 'baker', p: [4.5, 0, run(0.5, 40, 6)], act: 'walk', expr: 'surprised', ry: -0.4});
      break;
    case 'refugees': // the flow toward Wall Rose — big crowd with belongings
      P.push({who: 'woman', p: [-2.8, 0, run(-2, 0, 9)], act: 'walk', expr: 'worried', ry: 0.2, basket: true});
      P.push({who: 'man', p: [2.6, 0, run(-1, 12, 9)], act: 'walk', expr: 'neutral', ry: -0.2});
      P.push({who: 'kid', p: [0.2, 0, run(-0.5, 25, 8.5)], act: 'walk', expr: 'worried', ry: 0.1});
      P.push({who: 'shopper', p: [-4.6, 0, run(0, 18, 8)], act: 'walk', expr: 'sad', ry: 0.35, basket: true});
      P.push({who: 'baker', p: [4.9, 0, run(0.5, 35, 8)], act: 'walk', expr: 'worried', ry: -0.35, basket: true});
      P.push({who: 'teacher', p: [1.4, 0, run(1.5, 45, 7)], act: 'walk', expr: 'sad', ry: -0.1, basket: true});
      P.push({who: 'oldman', p: [-1.4, 0, run(2.5, 55, 6)], act: 'walk', expr: 'worried', ry: 0.3});
      P.push({who: 'grandma', p: [1.9, 0, run(3, 65, 3.5)], act: 'walk', expr: 'sad', ry: -0.25});
      P.push({who: 'cop', p: [-3.8, 0, run(1, 8, 8.5)], act: 'walk', expr: 'neutral', ry: 0.3});
      P.push({who: 'nurse', p: [3.9, 0, run(2, 55, 7)], act: 'walk', expr: 'worried', ry: -0.3});
      break;
    case 'eren': // child Eren + Mikasa among the survivors at the camp
      P.push({who: 'eren', p: [-0.9, 0, 6.0], ...seq(lf, [[0, 'idle', 'worried'], [130, 'talk', 'angry']]), ry: Math.PI + 0.35, gaze: [4, 3, -14]});
      P.push({who: 'mikasa', p: [0.5, 0, 6.6], act: 'idle', expr: 'sad', ry: Math.PI - 0.3, gaze: [4, 3, -14]});
      P.push({who: 'woman', p: [-3.4, 0, run(5.5, 20, 3)], act: 'walk', expr: 'worried', ry: 0.4, basket: true});
      P.push({who: 'man', p: [3.2, 0, run(6.2, 40, 3)], act: 'walk', expr: 'neutral', ry: 0.3});
      P.push({who: 'kid', p: [1.9, 0, 5.2], act: 'idle', expr: 'worried', ry: 2.7});
      P.push({who: 'teacher', p: [-2.2, 0, 7.4], act: 'idle', expr: 'sad', ry: 2.9});
      break;
    case 'armin': // child Armin separately, watching the camp / distant wall
      P.push({who: 'armin', p: [3.4, 0, 7.2], act: 'idle', expr: 'worried', ry: 2.75, gaze: [17, 3, -14]});
      P.push({who: 'woman', p: [2.0, 0, run(8.4, 10, 2.5)], act: 'walk', expr: 'sad', ry: 0.5, basket: true});
      P.push({who: 'man', p: [5.2, 0, 5.2], act: 'idle', expr: 'neutral', ry: 0.4});
      P.push({who: 'kid', p: [4.4, 0, 6.0], act: 'idle', expr: 'worried', ry: 2.9});
      P.push({who: 'shopper', p: [1.2, 0, 6.4], act: 'idle', expr: 'sad', ry: 2.6});
      P.push({who: 'oldman', p: [3.2, 0, 9.8], act: 'idle', expr: 'worried', ry: 2.8});
      break;
    case 'camp': // authorities organising the arriving survivors
      P.push({who: 'cop', p: [0.3, 0, 6.8], ...seq(lf, [[0, 'present', 'neutral'], [120, 'talk', 'neutral']]), ry: 0.4, gaze: [0, 1.4, 10]});
      P.push({who: 'woman', p: [-2.0, 0, run(5.0, 0, 4)], act: 'walk', expr: 'worried', ry: 0.35, basket: true});
      P.push({who: 'man', p: [1.8, 0, 10.6], act: 'idle', expr: 'neutral', ry: 2.8});
      P.push({who: 'kid', p: [-0.8, 0, run(6.0, 35, 3.5)], act: 'walk', expr: 'worried', ry: 0.2});
      P.push({who: 'teacher', p: [3.8, 0, 7.6], act: 'idle', expr: 'sad', ry: 2.7});
      P.push({who: 'baker', p: [-3.8, 0, 7.2], act: 'idle', expr: 'worried', ry: 2.9});
      P.push({who: 'oldman', p: [2.7, 0, 9.5], act: 'idle', expr: 'worried', ry: 2.8});
      P.push({who: 'shopper', p: [-4.6, 0, 8.6], act: 'idle', expr: 'sad', ry: 2.6, basket: true});
      break;
    case 'order': // the scale of the loss: camp in foreground, Rose direction behind
      P.push({who: 'cop', p: [-1.5, 0, 6.4], act: 'idle', expr: 'worried', ry: 2.9});
      P.push({who: 'woman', p: [0.8, 0, 7.0], act: 'idle', expr: 'sad', ry: 2.8, basket: true});
      P.push({who: 'man', p: [2.2, 0, 6.6], act: 'idle', expr: 'neutral', ry: 3.0});
      P.push({who: 'kid', p: [-0.4, 0, 7.8], act: 'idle', expr: 'worried', ry: 2.7});
      P.push({who: 'teacher', p: [3.6, 0, 7.4], act: 'idle', expr: 'sad', ry: 2.9});
      P.push({who: 'nurse', p: [-3.2, 0, 7.2], act: 'idle', expr: 'worried', ry: 2.8});
      break;
    case 'time': { // passage of time: same spots, CHILD looks swap to CADET looks at ~53.54s
      const trio: [Who, Who, Who] = cadetPhase ? ['eren2', 'mikasa2', 'armin2'] : ['eren', 'mikasa', 'armin'];
      const exprs = cadetPhase ? ['worried', 'neutral', 'worried'] : ['worried', 'sad', 'worried'];
      P.push({who: trio[0], p: [-1.2, 0, 6.4], act: 'idle', expr: exprs[0] as PersonP['expr'], ry: Math.PI + 0.2, gaze: [2, 3, -14]});
      P.push({who: trio[1], p: [0, 0, 7.0], act: 'idle', expr: exprs[1] as PersonP['expr'], ry: Math.PI, gaze: [2, 3, -14]});
      P.push({who: trio[2], p: [1.2, 0, 6.4], act: 'idle', expr: exprs[2] as PersonP['expr'], ry: Math.PI - 0.2, gaze: [2, 3, -14]});
      P.push({who: 'woman', p: [-3.2, 0, run(5.6, 10, 3)], act: 'walk', expr: 'sad', ry: 0.4, basket: true});
      P.push({who: 'man', p: [3.4, 0, run(6.0, 30, 3)], act: 'walk', expr: 'neutral', ry: 0.3});
      break; }
    case 'decision': // cadet Eren's resolve, trio at the training-ground edge
      P.push({who: 'eren2', p: [-12.8, 0, 3.2], ...seq(lf, [[0, 'idle', 'angry'], [110, 'present', 'worried']]), gaze: 'cam'});
      P.push({who: 'mikasa2', p: [-11.5, 0, 3.9], act: 'idle', expr: 'neutral', gaze: 'cam'});
      P.push({who: 'armin2', p: [-14.1, 0, 3.9], act: 'idle', expr: 'worried', gaze: 'cam'});
      break;
    case 'join': { // the three walk to the training grounds
      const wx = -3.5 + cl((lf - 15) / 180, 0, 1) * -8.5;
      P.push({who: 'eren2', p: [wx, 0, 3.7], act: 'walk', expr: 'angry', ry: -1.25});
      P.push({who: 'mikasa2', p: [wx + 1.3, 0, 3.3], act: 'walk', expr: 'neutral', ry: -1.25});
      P.push({who: 'armin2', p: [wx - 1.3, 0, 4.05], act: 'walk', expr: 'worried', ry: -1.25});
      P.push({who: 'woman', p: [wx - 3.0, 0, 3.15], act: 'walk', expr: 'sad', ry: -1.1, basket: true});
      P.push({who: 'man', p: [wx + 3.0, 0, 4.05], act: 'walk', expr: 'neutral', ry: -1.3});
      P.push({who: 'kid', p: [wx - 1.9, 0, 3.05], act: 'walk', expr: 'worried', ry: -1.2});
      break; }
    case 'odm': // harness training: Eren2 on the ropes, trio + cadet rows watching
      P.push({who: 'eren2', p: [-12.5, 0, 0.8], ...seq(lf, [[0, 'pull', 'angry'], [150, 'pull', 'worried'], [260, 'idle', 'worried']]), ry: 0.3});
      P.push({who: 'mikasa2', p: [-10.9, 0, 1.5], act: 'idle', expr: 'neutral', ry: Math.PI + 0.6, gaze: [-12.5, 1.8, 0.8]});
      P.push({who: 'armin2', p: [-14.1, 0, 2.1], act: 'idle', expr: 'worried', ry: Math.PI - 0.6, gaze: [-12.5, 1.8, 0.8]});
      P.push({who: 'oldman', p: [-10.6, 0, 0.6], act: 'idle', expr: 'neutral', ry: -1.2, gaze: [-12.5, 1.6, 0.8]});
      P.push({who: 'cadet', p: [-15.2, 0, 4.6], act: 'idle', expr: 'neutral', ry: Math.PI + 0.4});
      P.push({who: 'cadet', p: [-16.6, 0, 4.2], act: 'idle', expr: 'worried', ry: Math.PI + 0.2});
      P.push({who: 'cadet', p: [-14.0, 0, 5.4], act: 'present', expr: 'neutral', ry: Math.PI + 0.5});
      P.push({who: 'cadet', p: [-17.8, 0, 5.0], act: 'idle', expr: 'neutral', ry: Math.PI});
      break;
    case 'newgen': // a new generation: trio front, cadet rows behind
      P.push({who: 'eren2', p: [-13.2, 0, 3.4], act: 'idle', expr: 'angry', gaze: 'cam'});
      P.push({who: 'mikasa2', p: [-12.0, 0, 4.0], act: 'idle', expr: 'neutral', gaze: 'cam'});
      P.push({who: 'armin2', p: [-14.4, 0, 4.0], act: 'idle', expr: 'worried', gaze: 'cam'});
      P.push({who: 'cadet', p: [-16.8, 0, 5.2], act: 'idle', expr: 'neutral', ry: 0.2});
      P.push({who: 'cadet', p: [-11.0, 0, 5.6], act: 'idle', expr: 'worried', ry: -0.2});
      P.push({who: 'cadet', p: [-18.2, 0, 4.4], act: 'present', expr: 'neutral', ry: 0.1});
      P.push({who: 'cadet', p: [-9.8, 0, 4.8], act: 'idle', expr: 'neutral', ry: -0.1});
      break;
    case 'cliff': // trio backs at the training ground, pullback to the rig and wall
      P.push({who: 'eren2', p: [-13.4, 0, 3.6], act: 'idle', expr: 'worried', ry: Math.PI + 0.2});
      P.push({who: 'mikasa2', p: [-12.2, 0, 4.2], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'armin2', p: [-14.6, 0, 4.2], act: 'idle', expr: 'worried', ry: Math.PI - 0.2});
      P.push({who: 'cadet', p: [-16.4, 0, 5.4], act: 'idle', expr: 'neutral', ry: Math.PI});
      P.push({who: 'cadet', p: [-10.8, 0, 5.6], act: 'idle', expr: 'worried', ry: Math.PI});
      break;
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [] as CarP[], meters: [] as MeterP[], things: {}, clock: 12, nStoryCars: 0};
}
export const _v3 = null as unknown as V3;
export const _W = W;
