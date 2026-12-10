// Part 11 camera: rooftop tracking, save two-shot, Titan occlusion hold, alone push-in, aftermath wide.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL} from './timeline';
export const PROPS: Props = {
  gate: [[0, 3.2, -17], [4.6, 3.6, 1.2]],
  titan: [[3.2, 8, -24], [4.5, 8, 3]],
};
export const TAKES: Take[] = [
  {name: 'rush', why: 'tracking Eren sprint, arc to cornered Armin with Titan behind', keys: [
    K(SHOT_REAL.rush, ['eren'], 'FS', -10, 7, 38, {}),
    K(SHOT_REAL.rush + 6, ['armin'], 'MS', -14, 6, 38, {move: 'arc', lead: 0.4, dur: 1.4})]},
  {name: 'save', why: 'two-shot push as Eren shoves Armin clear', keys: [
    K(SHOT_REAL.save, ['eren', 'armin'], 'MS', -12, 6, 38, {push: 1.12})]},
  {name: 'taken', why: 'hold Eren+Armin as Titan hand descends; steam occlusion at end', keys: [
    K(SHOT_REAL.taken, ['eren', 'armin'], 'MS', 14, 5, 38, {push: 1.08})]},
  {name: 'alone', why: 'wide damaged rooftop, slow dolly push to Armin close', keys: [
    K(SHOT_REAL.alone, ['armin'], 'WS', -8, 7, 38, {}),
    K(SHOT_REAL.alone + 11, ['armin'], 'MCU', -4, 4, 36, {move: 'dolly', lead: 0.3, dur: 1.6, push: 1.1})]},
  {name: 'final', why: 'aftermath skyline wide, Armin foreground back, Mikasa distant', keys: [
    K(SHOT_REAL.final, ['armin'], 'WS', 0, 9, 38, {push: 1.06})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
