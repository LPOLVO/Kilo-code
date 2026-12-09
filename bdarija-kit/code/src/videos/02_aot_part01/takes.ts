// AoT Part 01 camera — continuous takes matched to the real voiceover timestamps (SHOT_REAL).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  wall: [[0, 7, -14], [3.5, 4.5, 2]],
  gate: [[0, 5, -14], [4, 5, 2]],
  titan: [[6.5, 17, -17.5], [5, 6, 3]],
  maria: [[-6, 8, -14], [7, 6.5, 2]],
  rose: [[6, 8, -32], [9, 6.5, 2]],
  sina: [[-4, 8, -50], [5, 5, 2]],
  market: [[0, 1, 6], [5, 1.5, 3]],
};
export const TAKES: Take[] = [
  {name: 'hook', why: 'aerial push toward Wall Maria, then settle on the street below', keys: [
    K(R.hook, 'prop:wall', 'WS', 8, 14, 42, {push: 1.12, sy: 0.35}),
    K(T('hook', 'ولكن'), ['woman', 'man'], 'MS', 18, 10, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'titans', why: 'slow ominous push on the wall exterior, no people', keys: [
    K(R.titans, 'prop:wall', 'WS', -22, 9, 44, {push: 1.18, sy: 0.3})]},
  {name: 'walls', why: 'high aerial across the three walls, pull-back reveals the spacing', keys: [
    K(R.walls, 'prop:sina', 'WS', 0, 38, 46, {push: 1.05, sy: 0.35}),
    K(T('walls', 'سور', 1), 'prop:maria', 'WS', 10, 34, 42, {move: 'pullpush', lead: 0.3, dur: 1.1, push: 1.1})]},
  {name: 'life', why: 'market street: travel across the civilians as life goes on', keys: [
    K(R.life, ['woman', 'man'], 'MS', -16, 14, 42, {push: 1.05}),
    K(T('life', 'بالأمان'), ['kid', 'shopper'], 'MS', 14, 10, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.08})]},
  {name: 'colossal', why: 'gate established, then tilt/reveal up to the Titan as it rises behind the wall', keys: [
    K(R.colossal, 'prop:gate', 'WS', 14, 9, 42, {push: 1.06}),
    K(T('colossal', 'عملاق'), 'prop:titan', 'MS', 18, 12, 40, {move: 'dolly', lead: 0.4, dur: 1.4, push: 1.08})]},
  {name: 'breach', why: 'impact kick on the gate at the strike word, hold the broken gate', keys: [
    K(R.breach, 'prop:gate', 'MS', 10, 10, 40, {push: 1.12})]},
  {name: 'chaos', why: 'tracking arc with the fleeing crowd', keys: [
    K(R.chaos, ['woman', 'man', 'kid'], 'FS', -14, 15, 42, {push: 1.05, move: 'arc', dur: 1.2})]},
  {name: 'kids', why: 'wide on the three children, then one close-up per name as it is spoken', keys: [
    K(R.kids, ['eren', 'mikasa', 'armin'], 'MS', 0, 10, 42, {push: 1.05}),
    K(59.60, 'eren', 'CU', 0, 8, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06}),
    K(61.10, 'mikasa', 'CU', -6, 8, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06}),
    K(62.70, 'armin', 'CU', 6, 8, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'final', why: 'pull back from the children to the wall, end on the cliffhanger', keys: [
    K(R.final, ['eren', 'mikasa', 'armin'], 'MS', 0, 12, 42, {push: 1.04}),
    K(T('final', 'سر'), 'prop:wall', 'WS', 0, 18, 44, {move: 'pullpush', lead: 0.4, dur: 1.2, push: 1.05})]},
];
export const KICKS: Kick[] = [{t: 44.44, a: 0.5, z: 0.85}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 44.44, a: 0.35}];
