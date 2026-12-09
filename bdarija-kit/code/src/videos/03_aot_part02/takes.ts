// AoT Part 02 camera — continuous takes on the real voiceover timestamps.
// Lessons applied: WS (not EWS) + small prop boxes + sy lift, camera-subject ≤ ~20 m (fog), people framed on people.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  gateOuter: [[0, 6, -14], [4, 5, 2]],
  gateInner: [[17, 6, -14], [4.5, 5, 2]],
  armored: [[17, 14, -17.5], [4.5, 6, 3]],
  home: [[-6.5, 2, -4], [3.5, 2.5, 2]],
  boats: [[2, 1.5, 15], [8, 2, 4]],
  wall: [[-4, 7, -14], [5, 6, 2]],
};
export const TAKES: Take[] = [
  {name: 'aftermath', why: 'wide on the breached outer gate, dust drifting, crowd below', keys: [
    K(R.aftermath, 'prop:gateOuter', 'WS', 10, 16, 42, {push: 1.1, sy: 0.3}),
    K(T('aftermath', 'لقاو'), ['woman', 'man'], 'MS', 16, 10, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'enter', why: 'titans in the gate background; tracking push toward the searching children', keys: [
    K(R.enter, 'prop:gateOuter', 'WS', -14, 12, 42, {push: 1.08, sy: 0.25}),
    K(T('enter', 'ولكن'), ['eren', 'mikasa', 'armin'], 'MS', 12, 10, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.08})]},
  {name: 'home', why: 'arrive at the ruined Yeager home, settle on Carla at the door', keys: [
    K(R.home, ['eren', 'mikasa'], 'MS', -12, 12, 42, {push: 1.05}),
    K(T('home', 'وكارلا'), 'carla', 'MCU', 8, 8, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 'carla', why: 'emotional close-ups: Carla, then Eren pushing at the beam', keys: [
    K(R.carla, 'carla', 'CU', 6, 6, 40, {push: 1.04}),
    K(T('carla', 'حاولو'), 'eren', 'CU', -8, 6, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'hannes', why: 'follow Hannes in, then hold the pleaded decision', keys: [
    K(R.hannes, ['eren', 'mikasa', 'carla'], 'MS', 28, 18, 42, {push: 1.06, sy: 0.2}),
    K(T('hannes', 'طلب'), ['hannes', 'eren'], 'MS', -10, 9, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'escape', why: 'tracking shot following Hannes carrying the children', keys: [
    K(R.escape, ['hannes', 'eren', 'mikasa'], 'MS', 14, 12, 42, {push: 1.08})]},
  {name: 'armin', why: 'Eren carried looking back at the home, then cut to Armin among refugees', keys: [
    K(R.armin, ['hannes', 'eren'], 'MS', -14, 11, 42, {push: 1.05}),
    K(57.0, 'armin', 'CU', 8, 8, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.07})]},
  {name: 'evac', why: 'pull-back over the refugee crowd toward the canal boats', keys: [
    K(R.evac, ['woman', 'man', 'armin'], 'FS', -16, 16, 42, {push: 1.05}),
    K(T('evac', 'روز'), 'prop:boats', 'WS', 0, 24, 44, {move: 'pullpush', lead: 0.4, dur: 1.2, push: 1.06, sy: 0.25})]},
  {name: 'defense', why: 'inner gate established, silhouette rising behind the wall', keys: [
    K(R.defense, 'prop:gateInner', 'WS', 12, 14, 42, {push: 1.08, sy: 0.3}),
    K(T('defense', 'مدرّع'), 'prop:armored', 'MS', 16, 10, 40, {move: 'dolly', lead: 0.4, dur: 1.2, push: 1.06})]},
  {name: 'reveal', why: 'upward tilt/reveal of the Armored Titan at the inner gate', keys: [
    K(R.reveal, 'prop:armored', 'MS', 14, 6, 40, {push: 1.12}),
    K(T('reveal', 'الداخلية'), ['cop', 'man'], 'MS', -12, 10, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'innerbreach', why: 'impact kick on the inner gate strike', keys: [
    K(R.innerbreach, 'prop:gateInner', 'MS', 10, 10, 40, {push: 1.12, sy: 0.2})]},
  {name: 'cliff', why: 'children/refugees backs, pull back to the breached inner gate for the question', keys: [
    K(R.cliff, ['eren', 'mikasa', 'armin'], 'MS', 0, 12, 42, {push: 1.05}),
    K(T('cliff', 'المدرّع'), 'prop:armored', 'WS', 8, 16, 44, {move: 'pullpush', lead: 0.4, dur: 1.3, push: 1.05, sy: 0.25})]},
];
export const KICKS: Kick[] = [{t: 82.90, a: 0.5, z: 0.85}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 82.90, a: 0.3}];
