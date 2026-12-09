// AoT Part 03 camera — continuous takes on the real voiceover timestamps (102.77s).
// Lessons applied: WS + small prop boxes + sy lift, ≤20 m subject distance, people framed on people.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  gateInner: [[17, 6, -14], [4.5, 5, 2]],
  wallMaria: [[6, 7, -14], [5, 6, 2]],
  camp: [[0, 1.5, 7], [5, 2, 3]],
  training: [[-15, 3, 1], [6, 4, 4]],
  rig: [[-16, 4, -3], [4, 5, 3]],
  wallRose: [[2, 7, -32], [7, 6, 2]],
};
export const TAKES: Take[] = [
  {name: 'aftermath', why: 'wide on the breached inner gate aftermath, backs of onlookers below', keys: [
    K(R.aftermath, 'prop:gateInner', 'EWS', 12, 20, 42, {push: 1.08, sy: 0.3}),
    K(T('aftermath', 'كيتلاشى'), ['cop', 'man'], 'MS', 16, 10, 40, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.05})]},
  {name: 'loss', why: 'aerial-feel wide across Wall Maria as the territory is lost', keys: [
    K(R.loss, 'prop:wallMaria', 'WS', -14, 20, 44, {push: 1.14, sy: 0.3})]},
  {name: 'refugees', why: 'tracking the crowd flow toward safety', keys: [
    K(R.refugees, ['woman', 'man'], 'FS', -16, 13, 42, {push: 1.06}),
    K(T('refugees', 'كيهربو'), ['kid', 'teacher'], 'MS', 14, 10, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.08})]},
  {name: 'eren', why: 'child Eren close-up with Mikasa, grief toward the wall', keys: [
    K(R.eren, ['eren', 'mikasa'], 'MS', -10, 10, 42, {push: 1.05}),
    K(T('eren', 'ينسا'), 'eren', 'CU', 6, 6, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.07})]},
  {name: 'armin', why: 'child Armin among the camp crowd', keys: [
    K(R.armin, 'armin', 'CU', -8, 8, 40, {push: 1.06}),
    K(T('armin', 'بعينيهم'), ['armin', 'kid'], 'MS', 12, 10, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.05})]},
  {name: 'camp', why: 'camp life: authorities organising the survivors', keys: [
    K(R.camp, ['cop', 'woman'], 'MS', -14, 12, 42, {push: 1.06}),
    K(T('camp', 'السلطات'), ['cop', 'woman'], 'MS', 10, 8, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 'order', why: 'pull back to the scale of the loss, Rose behind', keys: [
    K(R.order, 'prop:wallRose', 'WS', 0, 22, 44, {push: 1.08, sy: 0.3}),
    K(T('order', 'العمالقة'), ['cop', 'woman'], 'MS', -12, 12, 42, {move: 'pullpush', lead: 0.4, dur: 1.1, push: 1.05})]},
  {name: 'time', why: 'passage of time: child trio swaps to cadet trio in place', keys: [
    K(R.time, ['eren', 'mikasa', 'armin'], 'MS', 0, 12, 42, {push: 1.04}),
    K(53.54, ['eren2', 'mikasa2', 'armin2'], 'MS', 0, 10, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'decision', why: 'cadet Eren resolve close-up, trio resolving to train', keys: [
    K(R.decision, 'eren2', 'CU', 0, 7, 40, {push: 1.06}),
    K(T('decision', 'مقتانع'), ['eren2', 'mikasa2', 'armin2'], 'MS', -10, 10, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.05})]},
  {name: 'join', why: 'trio walks to the training grounds, tracking', keys: [
    K(R.join, ['eren2', 'mikasa2', 'armin2'], 'FS', 16, 44, 42, {push: 1.06}),
    K(T('join', 'يلتحقو'), 'prop:training', 'MS', 10, 14, 42, {move: 'arc', lead: 0.4, dur: 1.2, push: 1.06, sy: 0.25})]},
  {name: 'odm', why: 'harness training: Eren2 on the ropes, trio and cadets watching', keys: [
    K(R.odm, ['eren2', 'mikasa2', 'armin2'], 'MS', -8, 10, 42, {push: 1.05}),
    K(T('odm', 'الثلاثية'), 'eren2', 'MCU', 10, 7, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.07})]},
  {name: 'newgen', why: 'new generation wide with cadet rows, slow push-in', keys: [
    K(R.newgen, ['eren2', 'mikasa2', 'armin2'], 'MS', 0, 11, 42, {push: 1.1}),
    K(T('newgen', 'التدريب'), ['eren2', 'mikasa2', 'armin2'], 'MS', -14, 12, 42, {move: 'pullpush', lead: 0.4, dur: 1.2, push: 1.05})]},
  {name: 'cliff', why: 'trio backs at the training ground, pullback for the promise question', keys: [
    K(R.cliff, ['eren2', 'mikasa2', 'armin2'], 'MS', 0, 12, 42, {push: 1.05}),
    K(T('cliff', 'الوعد'), ['eren2', 'mikasa2', 'armin2'], 'MS', 14, 14, 42, {move: 'pullpush', lead: 0.4, dur: 1.3, push: 1.05})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
