// Part 09 staging (engine story): cadets arrive at Trost, Titan breach, alarm, reactions.
// Old frames = real frames (identity warp in timeline.ts). Feet on floor: p[1]=0 everywhere.
import {TOTAL, shotAt, W, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const ez = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const TITAN_GAZE: V3 = [0, 11, -21];
const GATE_GAZE: V3 = [0, 3, -17];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [];
  const u = ez(lf / len);
  switch (s.name) {
    case 'walk': { // cadets walking away from camera toward Trost gate (back view by velocity)
      const rows: [string, number, number, number][] = [
        ['eren', -1.15, 3.2, -3.2], ['mikasa', -0.35, 2.6, -3.8], ['armin', 0.45, 3.0, -3.4],
        ['jean', 1.25, 2.4, -4.0], ['cadet', -0.75, 1.4, -4.6], ['cadetf', 0.9, 1.2, -4.8]];
      rows.forEach(([who, x, z0, z1], i) => P.push({who: who as PersonP['who'], p: [x, 0, lerp(z0, z1, u)], act: 'walk', expr: i === 0 ? 'proud' : 'neutral', seed: i * 3 + 1}));
      break; }
    case 'trost': { // entering plaza, townsfolk bg crossing behind
      P.push({who: 'eren', p: [-1.1, 0, lerp(-1, -3.6, u)], act: 'walk', expr: 'proud', seed: 2});
      P.push({who: 'mikasa', p: [-0.2, 0, lerp(-1.3, -3.9, u)], act: 'walk', expr: 'neutral', seed: 5});
      P.push({who: 'armin', p: [0.7, 0, lerp(-1.1, -3.7, u)], act: 'walk', expr: 'neutral', seed: 8});
      P.push({who: 'woman', p: [lerp(-6, -3.4, u), 0, -6.2], act: 'walk', expr: 'neutral', seed: 11, bg: true});
      P.push({who: 'shopper', p: [lerp(5.5, 3.2, u), 0, -7], act: 'walk', expr: 'neutral', seed: 14, bg: true});
      P.push({who: 'man', p: [lerp(-4.5, -5.5, u), 0, -8.5], act: 'walk', expr: 'neutral', seed: 17, bg: true});
      break; }
    case 'calm': { // group standing; Eren excited (cheer) then shocked at "ولكن فجأة…"
      P.push({who: 'eren', p: [-1.5, 0, -2.6], ...seq(lf, [[0, 'idle', 'proud'], [95, 'cheer', 'proud'], [160, 'idle', 'shock']]), seed: 2});
      P.push({who: 'mikasa', p: [-0.4, 0, -2.9], act: 'cross', expr: 'neutral', seed: 5});
      P.push({who: 'armin', p: [0.7, 0, -2.7], act: 'think', expr: 'worried', seed: 8});
      P.push({who: 'jean', p: [1.8, 0, -3], act: 'idle', expr: 'neutral', seed: 11});
      P.push({who: 'woman', p: [lerp(-5, -2.2, u), 0, -5.6], act: 'walk', expr: 'neutral', seed: 14, bg: true});
      P.push({who: 'man', p: [lerp(4.6, 2.4, u), 0, -6.2], act: 'walk', expr: 'neutral', seed: 17, bg: true});
      break; }
    case 'titan': { // backs to camera, staring up at Titan over wall
      P.push({who: 'eren', p: [-1.2, 0, 1.6], view: 'back', act: 'idle', expr: 'shock', gaze: TITAN_GAZE, seed: 2});
      P.push({who: 'mikasa', p: [0, 0, 1.3], view: 'back', act: 'idle', expr: 'neutral', gaze: TITAN_GAZE, seed: 5});
      P.push({who: 'armin', p: [1.2, 0, 1.7], view: 'back', act: 'idle', expr: 'shock', gaze: TITAN_GAZE, seed: 8});
      P.push({who: 'woman', p: [-2.6, 0, 0.6], view: 'back', act: 'idle', expr: 'surprised', gaze: TITAN_GAZE, seed: 11});
      P.push({who: 'man', p: [2.7, 0, 0.8], view: 'back', act: 'idle', expr: 'surprised', gaze: TITAN_GAZE, seed: 14});
      break; }
    case 'gate': { // cadets facing breached gate (backs, foreground), Eren flexes
      P.push({who: 'eren', p: [-1.6, 0, -7.6], view: 'back', act: 'flex', expr: 'angry', gaze: GATE_GAZE, seed: 2});
      P.push({who: 'mikasa', p: [-0.3, 0, -8], view: 'back', act: 'cross', expr: 'neutral', gaze: GATE_GAZE, seed: 5});
      P.push({who: 'armin', p: [1.0, 0, -7.7], view: 'back', act: 'idle', expr: 'shock', gaze: GATE_GAZE, seed: 8});
      P.push({who: 'cadet', p: [-4.4, 0, -12.5], act: 'idle', expr: 'surprised', gaze: GATE_GAZE, seed: 11, bg: true});
      P.push({who: 'cadetf', p: [4.5, 0, -12.8], act: 'idle', expr: 'surprised', gaze: GATE_GAZE, seed: 14, bg: true});
      break; }
    case 'alarm': { // townsfolk hurrying toward camera/outward; cadets advance then stop
      const adv = ez(Math.min(lf, 200) / 200);
      P.push({who: 'eren', p: [-1.3, 0, lerp(-3, -5.2, adv)], ...seq(lf, [[0, 'walk', 'angry'], [200, 'idle', 'angry']]), seed: 2});
      P.push({who: 'mikasa', p: [-0.1, 0, lerp(-3.3, -5.5, adv)], ...seq(lf, [[0, 'walk', 'neutral'], [205, 'cross', 'neutral']]), seed: 5});
      P.push({who: 'armin', p: [1.1, 0, lerp(-3.1, -5.3, adv)], ...seq(lf, [[0, 'walk', 'worried'], [210, 'think', 'worried']]), seed: 8});
      ([['woman', -4.6, -1], ['shopper', -2.8, -1], ['man', 3.0, 1], ['grandma', 4.6, 1], ['teacher', -4.1, -1]] as const).forEach(([who, x0, dir], i) => {
        P.push({who, p: [x0 + dir * lf * 0.012, 0, lerp(-9 + (i % 2) * 1.5, -3.2, u)], act: 'walk', expr: 'surprised', seed: 20 + i * 3, bg: true});
      });
      break; }
    case 'eren': { // determination close group
      P.push({who: 'mikasa', p: [-1.7, 0, -2.2], act: 'cross', expr: 'neutral', seed: 5});
      P.push({who: 'eren', p: [0, 0, -1.6], ...seq(lf, [[0, 'flex', 'angry'], [140, 'point', 'angry'], [220, 'flex', 'angry']]), seed: 2});
      P.push({who: 'armin', p: [1.7, 0, -2.3], act: 'think', expr: 'worried', seed: 8});
      break; }
    case 'react': { // arc Mikasa -> Eren; Armin thinks, Jean reacts behind
      P.push({who: 'mikasa', p: [-1.6, 0, -2.2], act: 'cross', expr: 'neutral', seed: 5});
      P.push({who: 'armin', p: [0, 0, -2.6], act: 'think', expr: 'worried', seed: 8});
      P.push({who: 'eren', p: [1.6, 0, -2.2], ...seq(lf, [[0, 'flex', 'angry'], [260, 'idle', 'angry']]), seed: 2});
      P.push({who: 'jean', p: [3.1, 0, -3.4], act: 'idle', expr: 'surprised', seed: 11});
      P.push({who: 'cadetf', p: [-3.1, 0, -3.6], act: 'idle', expr: 'worried', seed: 14, bg: true});
      break; }
    case 'cliff': { // wide: Titan over wall, cadets small backs foreground, townsfolk leaving
      P.push({who: 'eren', p: [-1.2, 0, 2.2], view: 'back', act: 'idle', expr: 'shock', gaze: TITAN_GAZE, seed: 2});
      P.push({who: 'mikasa', p: [0, 0, 1.9], view: 'back', act: 'idle', expr: 'neutral', gaze: TITAN_GAZE, seed: 5});
      P.push({who: 'armin', p: [1.2, 0, 2.3], view: 'back', act: 'idle', expr: 'worried', gaze: TITAN_GAZE, seed: 8});
      P.push({who: 'woman', p: [lerp(-3.5, -4.8, u), 0, lerp(-6, -1, u)], act: 'walk', expr: 'surprised', seed: 11, bg: true});
      P.push({who: 'man', p: [lerp(4.2, 5.6, u), 0, lerp(-7, -2, u)], act: 'walk', expr: 'surprised', seed: 14, bg: true});
      break; }
    case 'final': { // backs to breached gate, cliffhanger
      P.push({who: 'mikasa', p: [-1.4, 0, 1.8], view: 'back', act: 'cross', expr: 'neutral', gaze: GATE_GAZE, seed: 5});
      P.push({who: 'eren', p: [0, 0, 1.4], view: 'back', act: 'flex', expr: 'angry', gaze: GATE_GAZE, seed: 2});
      P.push({who: 'armin', p: [1.4, 0, 1.9], view: 'back', act: 'idle', expr: 'worried', gaze: GATE_GAZE, seed: 8});
      break; }
    default:
      P.push({who: 'eren', p: [0, 0, 0], act: 'idle', expr: 'neutral'});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
export {W};
