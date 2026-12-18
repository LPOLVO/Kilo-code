// Part 12 staging: Full 3D cinematic continuation from Part 11 cliffhanger.
// Beats: Armin stunned on rooftop -> wide Trost rooftops -> Armin regains focus -> city evacuation -> Mikasa searching -> intercut Armin/Mikasa -> final wide + end card.
// Characters: armin, mikasa, eren (memory/flashback), Pure Titans (bg), cadets (bg).
// Pure Titans are detailed 3D models from pure_titan.png reference.
// Maneuver Gear: full harnesses, gas canisters, launchers, cables, hooks, blades, gas effects.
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
// Titan positions (distant, non-graphic)
const TITAN_ROOF: V3 = [8, 12, -35];
const TITAN_STREET: V3 = [-12, 8, -28];
const EREN_LAST: V3 = [0, 0, -3];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, len = s.len, P: PersonP[] = [];
  const u = ez(lf / len);
  switch (s.name) {
    case 'stunned': { // Armin frozen on damaged rooftop, Eren gone, Titan distant looming
      P.push({who: 'armin', p: [0, 0, -5], ...seq(lf, [[0, 'idle', 'shock'], [Math.round(len * 0.6), 'think', 'worried']]), gaze: EREN_LAST, seed: 8, gear: true});
      P.push({who: 'cadet', p: [lerp(-8, -6, u), 0, -12], act: 'walk', expr: 'worried', seed: 14, bg: true, gear: true});
      P.push({who: 'cadetf', p: [lerp(7, 5, u), 0, -14], act: 'walk', expr: 'surprised', seed: 17, bg: true, gear: true});
      break; }
    case 'rooftops': { // Wide Trost rooftops, atmospheric haze, distant Titans, smoke
      P.push({who: 'armin', p: [0, 0, -4], act: 'idle', expr: 'worried', gaze: [0, 5, -20], seed: 8, gear: true});
      P.push({who: 'cadet', p: [lerp(-12, -8, u), 0, -18], act: 'walk', expr: 'neutral', seed: 14, bg: true, gear: true});
      P.push({who: 'cadetf', p: [lerp(10, 6, u), 0, -20], act: 'walk', expr: 'worried', seed: 17, bg: true, gear: true});
      break; }
    case 'focus': { // Armin close-up regaining determination, preps to move, gear visible
      P.push({who: 'armin', p: [0, 0, -5], ...seq(lf, [[0, 'idle', 'worried'], [Math.round(len * 0.4), 'point', 'angry'], [Math.round(len * 0.7), 'walk', 'angry']]), gaze: [4, 2, -8], seed: 8, gear: true});
      break; }
    case 'evac': { // City evacuation street level, civilians, soldiers guiding, distant Titans
      P.push({who: 'cadet', p: [lerp(-6, -2, u), 0, -8], act: 'point', expr: 'neutral', seed: 14, bg: true, gear: true});
      P.push({who: 'cadetf', p: [lerp(4, 2, u), 0, -10], act: 'walk', expr: 'worried', seed: 17, bg: true, gear: true});
      P.push({who: 'jean', p: [lerp(-10, -4, u), 0, -12], act: 'walk', expr: 'angry', seed: 11, bg: true, gear: true});
      P.push({who: 'cadet', p: [lerp(8, 4, u), 0, -14], act: 'walk', expr: 'surprised', seed: 19, bg: true, gear: true});
      break; }
    case 'mikasa': { // Mikasa on rooftop scanning streets, red scarf, gear, not knowing Eren taken
      P.push({who: 'mikasa', p: [-2, 0, -6], ...seq(lf, [[0, 'walk', 'worried'], [Math.round(len * 0.5), 'think', 'worried']]), gaze: [0, 3, -15], seed: 5, gear: true, scarf: true});
      P.push({who: 'cadet', p: [lerp(-9, -7, u), 0, -15], act: 'walk', expr: 'neutral', seed: 14, bg: true, gear: true});
      break; }
    case 'intercut': { // Cross-cut: Armin moving across rooftops / Mikasa realizes group incomplete
      const mid = Math.round(len * 0.5);
      P.push({who: 'armin', p: [lerp(-4, 2, u), 0, -4], ...seq(lf, [[0, 'walk', 'angry'], [mid, 'walk', 'angry']]), gaze: [6, 2, -12], seed: 8, gear: true});
      P.push({who: 'mikasa', p: [2, 0, -10], ...seq(lf, [[0, 'idle', 'worried'], [mid, 'point', 'shock']]), gaze: [-4, 2, -10], seed: 5, gear: true, scarf: true});
      break; }
    case 'final': { // Wide unresolved Trost rooftops, Armin distant, Mikasa distant, end card follows
      P.push({who: 'armin', p: [-6, 0, 8], view: 'back', act: 'idle', expr: 'worried', gaze: [0, 8, -25], seed: 8, gear: true});
      P.push({who: 'mikasa', p: [5, 0, -10], act: 'cross', expr: 'worried', gaze: [-8, 5, -20], seed: 5, gear: true, scarf: true});
      break; }
    default:
      P.push({who: 'armin', p: [0, 0, -5], act: 'idle', expr: 'neutral', gear: true});
  }
  autoGaze(P, []);
  void SHOT_REAL;
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9 + f / 30 / 120, nStoryCars: 0};
}