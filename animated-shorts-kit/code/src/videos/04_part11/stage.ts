// Part 11 staging: Eren rushes rooftops to Armin (cornered, Titan looming distant),
// pushes him clear, Titan hand occludes Eren (non-graphic, no contact shown),
// Armin alone on damaged rooftop, aftermath wide with Mikasa distant silhouette.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOT_REAL} from './timeline';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const ez = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const cl01 = (t: number) => Math.min(1, Math.max(0, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const TITAN_GAZE: V3 = [3.2, 9, -24];
const EREN_SPOT: V3 = [-0.6, 1.2, -3.8];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [];
  const u = ez(lf / len);
  switch (s.name) {
    case 'rush': { // Eren sprinting laterally across rooftops toward Armin; arc lands on frozen Armin
      P.push({who: 'eren', p: [lerp(-5.5, -0.6, u), 0, -3.4], act: 'walk', expr: 'angry', seed: 2});
      P.push({who: 'armin', p: [1.8, 0, -4.2], ...seq(lf, [[0, 'think', 'worried'], [Math.round(len * 0.55), 'idle', 'shock']]), gaze: TITAN_GAZE, seed: 8});
      P.push({who: 'jean', p: [lerp(-7.2, -2.6, u), 0, -6.8], act: 'walk', expr: 'surprised', seed: 11, bg: true});
      P.push({who: 'cadet', p: [lerp(-6.4, -1.8, u), 0, -8.2], act: 'walk', expr: 'neutral', seed: 14, bg: true});
      break; }
    case 'save': { // Eren arrives, pushes Armin clear (Armin slides right), Eren stops facing Titan side
      const arrive = ez(cl01(lf / 130));
      const push = ez(cl01((lf - 135) / 65));
      P.push({who: 'eren', p: [lerp(-3.4, -0.75, arrive), 0, -3.6], ...seq(lf, [[0, 'walk', 'angry'], [135, 'point', 'angry']]), seed: 2});
      P.push({who: 'armin', p: [lerp(0, 1.25, push), 0, -4.0], ...seq(lf, [[0, 'idle', 'shock'], [135, 'slump', 'shock'], [210, 'idle', 'worried']]), seed: 8});
      P.push({who: 'cadetf', p: [lerp(-5.5, -3.9, u), 0, -7.5], act: 'walk', expr: 'surprised', seed: 14, bg: true});
      break; }
    case 'taken': { // Eren stands alone before looming Titan (hand descends, steam occludes at end); Armin watches side
      P.push({who: 'eren', p: [-0.6, 0, -3.8], ...seq(lf, [[0, 'idle', 'shock'], [Math.round(len * 0.5), 'idle', 'angry']]), gaze: [1.5, 5, -8], seed: 2});
      P.push({who: 'armin', p: [1.7, 0, -4.3], act: 'idle', expr: 'shock', gaze: EREN_SPOT, seed: 8});
      break; }
    case 'alone': { // Armin alone on damaged rooftop, stunned, looks to empty spot then skyline; cadets far bg
      P.push({who: 'armin', p: [0, 0, -4.0], ...seq(lf, [[0, 'idle', 'shock'], [Math.round(len * 0.4), 'think', 'worried'], [Math.round(len * 0.75), 'idle', 'worried']]), gaze: EREN_SPOT, seed: 8});
      P.push({who: 'cadet', p: [lerp(-7.5, -6.2, u), 0, -11.5], act: 'walk', expr: 'neutral', seed: 14, bg: true});
      P.push({who: 'cadetf', p: [lerp(6.8, 5.6, u), 0, -12], act: 'walk', expr: 'worried', seed: 17, bg: true});
      break; }
    case 'final': { // wide aftermath: Armin back foreground alone; Mikasa distant silhouette far roof (no meeting)
      P.push({who: 'armin', p: [0, 0, 1.6], view: 'back', act: 'idle', expr: 'worried', gaze: [0, 9, -19], seed: 8});
      P.push({who: 'mikasa', p: [-4.5, 0, -9.5], act: 'cross', expr: 'neutral', seed: 5, bg: true});
      P.push({who: 'cadet', p: [lerp(5.5, 4.4, u), 0, -11], act: 'walk', expr: 'worried', seed: 14, bg: true});
      break; }
    default:
      P.push({who: 'eren', p: [0, 0, 0], act: 'idle', expr: 'neutral'});
  }
  autoGaze(P, []);
  void SHOT_REAL;
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}
