// Part 10 camera: engine takes per location beat (gate -> street -> courtyard -> rooftops -> alley -> rush).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL} from './timeline';
export const PROPS: Props = {
  gate: [[0, 3.2, -17], [4.6, 3.6, 1.2]],
  walltop: [[0, 10.5, -19], [9, 3.5, 2]],
};
export const TAKES: Take[] = [
  {name: 'aftermath', why: 'wide breached gate, dust aftermath, push in', keys: [
    K(SHOT_REAL.aftermath, ['prop:gate'], 'WS', -12, 8, 38, {push: 1.08})]},
  {name: 'steam', why: 'low wide gate/wall as Titan vanishes into steam', keys: [
    K(SHOT_REAL.steam, ['prop:gate'], 'WS', 0, -3, 40, {push: 1.12})]},
  {name: 'response', why: 'street evacuation, garrison directing', keys: [
    K(SHOT_REAL.response, ['cadet', 'cadetf', 'jean'], 'FS', 18, 7, 38, {push: 1.06})]},
  {name: 'orders', why: 'cadets receive orders in courtyard', keys: [
    K(SHOT_REAL.orders, ['eren', 'mikasa', 'armin'], 'MS', -10, 6, 38, {push: 1.08})]},
  {name: 'prepare', why: 'gear preparation group, whip insert on Eren arms/harness', keys: [
    K(SHOT_REAL.prepare, ['eren', 'mikasa', 'armin'], 'MS', 0, 5, 38, {}),
    K(SHOT_REAL.prepare + 6, ['arms:eren'], 'ECU', 0, 4, 36, {move: 'whip', dur: 0.35})]},
  {name: 'rooftops', why: 'lateral rooftop run, arc from group to Eren+Mikasa', keys: [
    K(SHOT_REAL.rooftops, ['eren', 'mikasa', 'armin'], 'FS', 0, 7, 38, {}),
    K(SHOT_REAL.rooftops + 4.5, ['eren', 'mikasa'], 'MS', -12, 6, 38, {move: 'arc', lead: 0.4, dur: 1.6})]},
  {name: 'armin', why: 'Armin separated in alley, danger ahead, push in', keys: [
    K(SHOT_REAL.armin, ['armin'], 'FS', -8, 5, 38, {push: 1.12})]},
  {name: 'rush', why: 'Eren rushes toward Armin, tracking push to close hold (cliffhanger)', keys: [
    K(SHOT_REAL.rush, ['eren'], 'FS', -14, 7, 38, {}),
    K(SHOT_REAL.rush + 5.5, ['eren'], 'MCU', -6, 5, 36, {move: 'dolly', lead: 0.3, dur: 1.2, push: 1.1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
