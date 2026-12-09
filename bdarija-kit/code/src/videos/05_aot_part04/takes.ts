// AoT Part 04 camera — continuous takes on the real voiceover timestamps (86.28s, waiver documented in solids.ts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  training: [[-15, 3, 1], [6, 4, 4]],
  rig: [[-16, 4, -3], [4, 5, 3]],
  harness: [[-12.5, 2, 0.6], [1.6, 2.2, 1.2]],
  barracks: [[-17, 2.5, -10.5], [4, 2.5, 2.5]],
};
export const TAKES: Take[] = [
  {name: 'newchapter', why: 'wide push-in over the training grounds as the trio enters', keys: [
    K(R.newchapter, 'prop:training', 'WS', 10, 18, 44, {push: 1.12, sy: 0.25}),
    K(T('newchapter', 'المرحلة'), ['eren2', 'mikasa2', 'armin2'], 'MS', -14, 12, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'newcadets', why: 'formation among the recruits', keys: [
    K(R.newcadets, ['eren2', 'mikasa2', 'armin2'], 'FS', -12, 12, 42, {push: 1.05}),
    K(T('newcadets', 'شباب'), ['eren2', 'mikasa2', 'armin2'], 'MS', -12, 12, 42, {move: 'arc', lead: 0.3, dur: 1.1, push: 1.06})]},
  {name: 'motivations', why: 'short individual beats across the yard', keys: [
    K(R.motivations, ['cadet', 'eren2'], 'MS', -14, 10, 42, {push: 1.05}),
    K(T('motivations', 'يحمي'), 'eren2', 'MCU', 10, 8, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 'determination', why: 'Eren resolve close-up', keys: [
    K(R.determination, 'eren2', 'CU', 0, 6, 40, {push: 1.08}),
    K(T('determination', 'هدف'), ['eren2', 'mikasa2'], 'MS', -10, 9, 42, {move: 'pullpush', lead: 0.3, dur: 1.0, push: 1.05})]},
  {name: 'instructor', why: 'Shadis introduced commanding before the formation (low angle)', keys: [
    K(R.instructor, 'shadis', 'MS', 8, -4, 40, {push: 1.08}),
    K(T('instructor', 'شاديس'), ['shadis', 'eren2'], 'MS', -12, 8, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'firsttraining', why: 'basics at the wooden rig, trio observing', keys: [
    K(R.firsttraining, 'prop:rig', 'WS', 12, 14, 44, {push: 1.08, sy: 0.25}),
    K(T('firsttraining', 'السلاح'), ['eren2', 'mikasa2'], 'MS', -12, 10, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'gear', why: 'maneuver gear test introduced at the harness frame, reveal of the platform', keys: [
    K(R.gear, 'prop:harness', 'MCU', 8, 8, 40, {push: 1.1}),
    K(T('gear', 'الأبعاد'), 'prop:rig', 'WS', 12, 16, 44, {move: 'pullpush', lead: 0.4, dur: 1.3, push: 1.06, sy: 0.25})]},
  {name: 'mikasa', why: 'Mikasa performs the balance test confidently', keys: [
    K(R.mikasa, 'mikasa2', 'MS', -10, 10, 42, {push: 1.06}),
    K(T('mikasa', 'بسهولة'), 'mikasa2', 'MCU', 8, 7, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'armin', why: 'Armin concentrates, gradual improvement', keys: [
    K(R.armin, 'armin2', 'MS', 10, 9, 42, {push: 1.06}),
    K(T('armin', 'ويتحسن'), 'armin2', 'CU', -6, 6, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.07})]},
  {name: 'erenfail', why: 'Eren first failure at the pole', keys: [
    K(R.erenfail, 'eren2', 'MS', -10, 10, 42, {push: 1.08}),
    K(T('erenfail', 'متوقع'), 'eren2', 'MCU', 8, 7, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'attempts', why: 'repeated attempts progression', keys: [
    K(R.attempts, ['eren2', 'mikasa2', 'armin2'], 'MS', -18, 11, 42, {push: 1.06}),
    K(T('attempts', 'التوازن'), 'eren2', 'MCU', -8, 6, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'frustration', why: 'Eren frustration close-up, trio soft behind', keys: [
    K(R.frustration, 'eren2', 'CU', 0, 6, 40, {push: 1.06}),
    K(T('frustration', 'صدمة'), 'eren2', 'MCU', 10, 7, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'mystery', why: 'push-in on Eren and his equipment, cause not revealed', keys: [
    K(R.mystery, 'prop:harness', 'MCU', -14, 8, 40, {push: 1.12}),
    K(T('mystery', 'فالمعدات'), 'eren2', 'CU', 8, 6, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.07})]},
  {name: 'cliff', why: 'Eren by the platform, pullback over the field for the cliffhanger', keys: [
    K(R.cliff, ['eren2', 'mikasa2', 'armin2'], 'MS', 0, 12, 42, {push: 1.04}),
    K(T('cliff', 'عقبة'), 'prop:training', 'WS', 8, 18, 44, {move: 'pullpush', lead: 0.4, dur: 1.3, push: 1.06, sy: 0.25})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
