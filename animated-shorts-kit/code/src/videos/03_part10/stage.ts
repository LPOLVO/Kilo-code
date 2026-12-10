// Part 10 staging (engine story): aftermath -> steam vanishing -> evacuation -> orders ->
// gear preparation -> rooftops -> Armin separated -> Eren rushes (cliffhanger, Part 11).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const ez = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const GATE_GAZE: V3 = [0, 3.5, -17];
const UP_GAZE: V3 = [0, 4.5, -14];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [];
  const u = ez(lf / len);
  switch (s.name) {
    case 'aftermath': { // dust/alarm at breached gate; crowd dispersing, cadets backs foreground
      P.push({who: 'eren', p: [-1.3, 0, -6.4], view: 'back', act: 'idle', expr: 'surprised', gaze: GATE_GAZE, seed: 2});
      P.push({who: 'mikasa', p: [-0.2, 0, -6.7], view: 'back', act: 'cross', expr: 'neutral', gaze: GATE_GAZE, seed: 5});
      P.push({who: 'armin', p: [0.9, 0, -6.5], view: 'back', act: 'idle', expr: 'worried', gaze: GATE_GAZE, seed: 8});
      ([['woman', -3.0], ['shopper', -1.9], ['man', 2.0], ['grandma', 3.1], ['teacher', -0.9]] as const).forEach(([who, x0], i) => {
        P.push({who, p: [x0, 0, lerp(-11 + (i % 2) * 1.6, -4.5, u)], act: 'walk', expr: 'surprised', seed: 20 + i * 3, bg: true});
      });
      break; }
    case 'steam': { // cadets backs, Titan vanishing into steam over gate (set animates sink/steam)
      P.push({who: 'eren', p: [-1.2, 0, 1.8], view: 'back', act: 'idle', expr: 'shock', gaze: [0, 10, -20], seed: 2});
      P.push({who: 'mikasa', p: [0, 0, 1.5], view: 'back', act: 'idle', expr: 'neutral', gaze: [0, 10, -20], seed: 5});
      P.push({who: 'armin', p: [1.2, 0, 1.9], view: 'back', act: 'idle', expr: 'shock', gaze: [0, 10, -20], seed: 8});
      P.push({who: 'woman', p: [-2.7, 0, 0.8], view: 'back', act: 'idle', expr: 'surprised', gaze: [0, 10, -20], seed: 11});
      P.push({who: 'man', p: [2.8, 0, 1.0], view: 'back', act: 'idle', expr: 'surprised', gaze: [0, 10, -20], seed: 14});
      break; }
    case 'response': { // garrison directing evacuation in street; civilians hurrying toward camera sides
      P.push({who: 'cadet', p: [-2.4, 0, -6.5], act: 'point', expr: 'angry', seed: 3});
      P.push({who: 'cadetf', p: [2.5, 0, -6.8], act: 'point', expr: 'angry', seed: 6});
      P.push({who: 'jean', p: [-0.9, 0, -7.4], act: 'wave', expr: 'surprised', seed: 9});
      ([['woman', -3.0, -10.5], ['shopper', -1.7, -9.1], ['man', 1.9, -10.5], ['grandma', 3.1, -9.1], ['teacher', 0.6, -8.3]] as const).forEach(([who, x0, z0], i) => {
        P.push({who, p: [x0, 0, lerp(z0 - 3, -9.6, u)], act: 'walk', expr: 'worried', seed: 22 + i * 3, bg: true});
      });
      break; }
    case 'orders': { // officer (back to camera, pointing) gives deployment orders; cadets lined facing him
      P.push({who: 'cadet', p: [-2.2, 0, -4.2], view: 'side', act: 'point', expr: 'angry', gaze: [0, 1.2, -5.5], seed: 3});
      P.push({who: 'eren', p: [-1.7, 0, -5.2], act: 'idle', expr: 'angry', seed: 2});
      P.push({who: 'mikasa', p: [-0.55, 0, -5.5], act: 'cross', expr: 'neutral', seed: 5});
      P.push({who: 'armin', p: [0.6, 0, -5.4], act: 'think', expr: 'worried', seed: 8});
      P.push({who: 'jean', p: [1.75, 0, -5.6], act: 'idle', expr: 'surprised', seed: 11});
      P.push({who: 'cadetf', p: [-2.85, 0, -5.8], act: 'idle', expr: 'neutral', seed: 14, bg: true});
      P.push({who: 'cadet', p: [2.9, 0, -5.9], act: 'idle', expr: 'neutral', seed: 17, bg: true});
      break; }
    case 'prepare': { // gear check: Eren impatient (flex/point), Mikasa arms crossed checking, Armin anxious think
      P.push({who: 'eren', p: [-1.45, 0, -2.4], ...seq(lf, [[0, 'flex', 'angry'], [150, 'point', 'angry'], [300, 'flex', 'angry']]), seed: 2});
      P.push({who: 'mikasa', p: [0, 0, -2.7], act: 'cross', expr: 'neutral', seed: 5});
      P.push({who: 'armin', p: [1.45, 0, -2.5], ...seq(lf, [[0, 'think', 'worried'], [220, 'idle', 'worried']]), seed: 8});
      break; }
    case 'rooftops': { // cadets running laterally across rooftops (side view by velocity); arc to Eren+Mikasa
      const xOf = (x0: number, sp: number) => x0 + lf * sp;
      P.push({who: 'eren', p: [xOf(-3.4, 0.045), 0, -3.2], act: 'walk', expr: 'angry', seed: 2});
      P.push({who: 'mikasa', p: [xOf(-4.3, 0.045), 0, -3.7], act: 'walk', expr: 'neutral', seed: 5});
      P.push({who: 'armin', p: [xOf(-1.9, 0.045), 0, -4.6], act: 'walk', expr: 'worried', seed: 8});
      P.push({who: 'jean', p: [xOf(-5.4, 0.042), 0, -5.4], act: 'walk', expr: 'surprised', seed: 11});
      P.push({who: 'cadet', p: [xOf(-6.2, 0.04), 0, -7.2], act: 'walk', expr: 'neutral', seed: 14, bg: true});
      P.push({who: 'cadetf', p: [xOf(-1.6, 0.038), 0, -8.4], act: 'walk', expr: 'neutral', seed: 17, bg: true});
      break; }
    case 'armin': { // Armin separated in alley, danger ahead (gaze up the alley); crowd streams past far sides
      P.push({who: 'armin', p: [0, 0, -3.4], ...seq(lf, [[0, 'think', 'worried'], [110, 'idle', 'shock']]), gaze: UP_GAZE, seed: 8});
      ([['woman', -3.1, -11], ['man', 3.1, -10], ['shopper', -2.2, -8.5]] as const).forEach(([who, x0, z0], i) => {
        P.push({who, p: [x0, 0, lerp(z0, -6.2, u)], act: 'walk', expr: 'surprised', seed: 24 + i * 3, bg: true});
      });
      break; }
    case 'rush': { // Eren sprints toward danger; Mikasa follows behind. Stop before outcome (Part 11).
      const run = ez(lf / len);
      P.push({who: 'eren', p: [lerp(-1.4, -0.5, run), 0, lerp(-9, 0.8, run)], act: 'walk', expr: 'angry', seed: 2});
      P.push({who: 'mikasa', p: [lerp(-2.6, -2.0, run), 0, lerp(-9.5, -3.2, run)], act: 'walk', expr: 'neutral', seed: 5});
      P.push({who: 'armin', p: [0.2, 0, -12.5], act: 'idle', expr: 'shock', gaze: UP_GAZE, seed: 8, bg: true});
      break; }
    default:
      P.push({who: 'eren', p: [0, 0, 0], act: 'idle', expr: 'neutral'});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
