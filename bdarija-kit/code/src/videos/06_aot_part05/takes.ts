// AoT Part 05 camera — continuous takes on the real voiceover timestamps (79.96s, waiver in solids.ts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  training: [[-15, 3, 1], [6, 4, 4]],
  rig: [[-16, 4, -3], [4, 5, 3]],
  harness: [[-12.5, 2, 0.6], [1.6, 2.2, 1.2]],
};
export const TAKES: Take[] = [
  {name: 'aftermath', why: 'continue Part 04: Eren at the pole, slow push on his disappointment', keys: [
    K(R.aftermath, 'eren2', 'MS', -12, 10, 42, {push: 1.08}),
    K(T('aftermath', 'كيبعد'), 'eren2', 'CU', 6, 6, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.07})]},
  {name: 'instructor', why: 'Shadis re-inspects the equipment', keys: [
    K(R.instructor, 'shadis', 'MS', -14, 10, 42, {push: 1.07}),
    K(T('instructor', 'يفحص'), ['shadis', 'eren2'], 'MS', 10, 9, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 'discovery', why: 'belt close-up revelation (west camera, subjects clear)', keys: [
    K(R.discovery, 'prop:harness', 'MCU', -16, 8, 40, {push: 1.12}),
    K(T('discovery', 'فالحزام'), 'eren2', 'MCU', 10, 7, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'corrected', why: 'belt corrected, Eren prepares again', keys: [
    K(R.corrected, ['shadis', 'eren2'], 'MS', -12, 10, 42, {push: 1.06}),
    K(T('corrected', 'تصلح'), 'eren2', 'MCU', 8, 7, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.07})]},
  {name: 'success', why: 'Eren maintains balance — stable success (west camera, watchers east)', keys: [
    K(R.success, 'eren2', 'MS', -12, 10, 42, {push: 1.08}),
    K(T('success', 'وينجح'), 'eren2', 'MCU', -6, 7, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.07})]},
  {name: 'confidence', why: 'first proof he can continue: Eren close-up push-in', keys: [
    K(R.confidence, 'eren2', 'CU', 0, 6, 40, {push: 1.08}),
    K(T('confidence', 'دليل'), ['eren2', 'mikasa2'], 'MS', -10, 9, 42, {move: 'pullpush', lead: 0.3, dur: 1.0, push: 1.05})]},
  {name: 'grouptrain', why: 'wide yard, cadets moving between areas', keys: [
    K(R.grouptrain, 'prop:training', 'WS', 10, 18, 44, {push: 1.1, sy: 0.25}),
    K(T('grouptrain', 'بسيطة'), ['eren2', 'mikasa2'], 'MS', -12, 11, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'teamwork', why: 'coordinated groups at the rig', keys: [
    K(R.teamwork, 'prop:rig', 'WS', -12, 14, 44, {push: 1.08, sy: 0.25}),
    K(T('teamwork', 'كمجموعة'), ['eren2', 'mikasa2', 'armin2'], 'MS', 12, 10, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'standouts', why: 'friendships/rivalry: short cadet moments', keys: [
    K(R.standouts, ['cadet', 'eren2'], 'MS', -12, 10, 42, {push: 1.05}),
    K(T('standouts', 'والتنافس'), ['mikasa2', 'armin2'], 'MS', 12, 10, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'mikasa', why: 'Mikasa among the strongest: controlled exercise', keys: [
    K(R.mikasa, 'mikasa2', 'MS', -10, 10, 42, {push: 1.07}),
    K(T('mikasa', 'الأقوى'), 'mikasa2', 'MCU', 8, 7, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'armin', why: 'Armin relies on intelligence: observing/thinking', keys: [
    K(R.armin, 'armin2', 'MS', 10, 9, 42, {push: 1.06}),
    K(T('armin', 'الذكاء'), 'armin2', 'CU', 14, 6, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.07})]},
  {name: 'eren', why: 'Eren determination at the ropes', keys: [
    K(R.eren, 'eren2', 'MS', 14, 10, 42, {push: 1.07}),
    K(T('eren', 'إصرار'), 'eren2', 'CU', 8, 6, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.07})]},
  {name: 'mysterious', why: 'introduction of the calm, different cadet (unnamed)', keys: [
    K(R.mysterious, 'annie', 'MS', 10, 10, 42, {push: 1.07}),
    K(T('mysterious', 'مختلف'), ['annie', 'eren2'], 'MS', 12, 9, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'who', why: 'mysterious cadet close-up push-in', keys: [
    K(R.who, 'annie', 'CU', 0, 6, 40, {push: 1.1}),
    K(T('who', 'المجند'), ['annie', 'mikasa2'], 'MCU', -10, 7, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.05})]},
  {name: 'cliff', why: 'pullback over the training ground for the cliffhanger', keys: [
    K(R.cliff, ['annie', 'eren2', 'mikasa2'], 'MS', 0, 12, 42, {push: 1.05}),
    K(T('cliff', 'المفاجآت'), 'prop:training', 'WS', 8, 18, 44, {move: 'pullpush', lead: 0.4, dur: 1.3, push: 1.06, sy: 0.25})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
