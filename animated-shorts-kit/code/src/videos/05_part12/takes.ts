// Part 12 camera: Cinematic 3D camera work for each beat.
// No captions anywhere. Ending: slow down -> music fade -> darken -> black -> end text.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL} from './timeline';

export const PROPS: Props = {
  gate: [[0, 3.2, -17], [4.6, 3.6, 1.2]],
  titan_roof: [[8, 12, -35], [5, 12, 4]],
  titan_street: [[-12, 8, -28], [4, 8, 3]],
  eren_spot: [[0, 0, -3], [0, 0, 0]],
};

export const TAKES: Take[] = [
  {name: 'stunned', why: 'Armin frozen on rooftop, slow push-in, Titan looming distant bg', keys: [
    // Wider initial framing to avoid top crop
    K(SHOT_REAL.stunned, ['armin'], 'MS', -3, 6, 42, {push: 1.06, fov: 40}),
    K(SHOT_REAL.stunned + 10, ['armin'], 'MCU', -1.5, 4.5, 38, {move: 'dolly', lead: 0.2, dur: 1.2, push: 1.08}),
  ]},
  {name: 'rooftops', why: 'Wide establishing Trost rooftops, atmospheric haze, distant Titans', keys: [
    K(SHOT_REAL.rooftops, ['armin'], 'WS', 0, 12, 44, {push: 1.04, fov: 44}),
    K(SHOT_REAL.rooftops + 15, ['armin'], 'FS', -2, 14, 46, {move: 'crane', lead: 0.15, dur: 2.5, push: 1.06}),
  ]},
  {name: 'focus', why: 'Armin close-up regaining determination, gear detail visible', keys: [
    // Start wider (MCU not CU) to avoid top crop throughout
    K(SHOT_REAL.focus, ['armin'], 'MCU', -1, 4, 36, {push: 1.1}),
    K(SHOT_REAL.focus + 8, ['armin'], 'MCU', -0.5, 3.5, 34, {move: 'dolly', lead: 0.25, dur: 1.0, push: 1.1}),
    // Hold MCU, don't go to CU
  ]},
  {name: 'evac', why: 'Street evacuation, civilians, soldiers, distant danger', keys: [
    K(SHOT_REAL.evac, ['cadet', 'cadetf'], 'MS', -5, 7, 42, {push: 1.05}),
    // Track less aggressively, keep wider
    K(SHOT_REAL.evac + 12, ['jean', 'cadet'], 'FS', -5, 9, 44, {move: 'track', lead: 0.2, dur: 2.0, push: 1.03}),
  ]},
  {name: 'mikasa', why: 'Mikasa on rooftop scanning, red scarf flowing, gear equipped', keys: [
    K(SHOT_REAL.mikasa, ['mikasa'], 'MS', -2, 6, 40, {push: 1.06}),
    K(SHOT_REAL.mikasa + 10, ['mikasa'], 'MCU', -1, 4.5, 36, {move: 'arc', lead: 0.2, dur: 1.5, push: 1.1}),
  ]},
  {name: 'intercut', why: 'Cross-cut Armin running rooftops / Mikasa realizing group missing', keys: [
    K(SHOT_REAL.intercut, ['armin'], 'WS', -6, 10, 42, {push: 1.04}),
    K(SHOT_REAL.intercut + 8, ['mikasa'], 'MCU', -1.5, 4.5, 38, {push: 1.08}),
    K(SHOT_REAL.intercut + 16, ['armin'], 'MS', -4, 6, 40, {move: 'track', lead: 0.3, dur: 1.8, push: 1.05}),
  ]},
  {name: 'final', why: 'Wide unresolved city, slow slowdown, then fade to black + end text', keys: [
    K(SHOT_REAL.final, ['armin', 'mikasa'], 'WS', 0, 14, 46, {push: 1.02}),
    K(SHOT_REAL.final + 20, ['armin', 'mikasa'], 'FS', -2, 16, 48, {move: 'crane', lead: 0.1, dur: 3.0, push: 1.03}),
  ]},
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];