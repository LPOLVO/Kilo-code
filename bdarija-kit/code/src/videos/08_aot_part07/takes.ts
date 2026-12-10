// AoT Part 07 camera — continuous takes on the real voiceover timestamps (117.55s, gate passed).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  training: [[-15, 3, 1], [6, 4, 4]],
  rig: [[-16, 4, -3], [4, 5, 3]],
  harness: [[-12.5, 2, 0.6], [1.6, 2.2, 1.2]],
};
export const TAKES: Take[] = [
  {name: 'continuation', why: 'new phase: trio entering the next training period', keys: [
    K(R.continuation, ['eren2', 'mikasa2', 'armin2'], 'MS', -12, 11, 42, {push: 1.07}),
    K(T('continuation', 'جديدة'), 'eren2', 'MCU', 8, 7, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.06})]},
  {name: 'timepasses', why: 'days into months of drilling across the yard', keys: [
    K(R.timepasses, 'prop:training', 'WS', 10, 18, 44, {push: 1.1, sy: 0.25}),
    K(T('timepasses', 'الشهور'), ['eren2', 'mikasa2'], 'MS', -12, 11, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'cooperation', why: 'teamwork at the rig, trio observing', keys: [
    K(R.cooperation, 'prop:rig', 'WS', -12, 14, 44, {push: 1.08, sy: 0.25}),
    K(T('cooperation', 'كفريق'), ['eren2', 'mikasa2', 'armin2'], 'MS', 12, 10, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'mikasa', why: 'Mikasa standout exercise', keys: [
    K(R.mikasa, 'mikasa2', 'MS', -10, 10, 42, {push: 1.07}),
    K(T('mikasa', 'تميزاً'), 'mikasa2', 'MCU', 8, 7, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'eren', why: 'Eren determination at the ropes', keys: [
    K(R.eren, 'eren2', 'MS', 14, 10, 42, {push: 1.07}),
    K(T('eren', 'يتحسن'), 'eren2', 'CU', 8, 6, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.07})]},
  {name: 'armin', why: 'Armin method: observing/thinking', keys: [
    K(R.armin, 'armin2', 'MS', 10, 9, 42, {push: 1.06}),
    K(T('armin', 'الصحيحة'), 'armin2', 'CU', 14, 6, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.07})]},
  {name: 'marco', why: 'Marco intro conservative group shot with Jean (no CU identity claim)', keys: [
    K(R.marco, ['jean', 'eren2'], 'MS', -12, 10, 42, {push: 1.06}),
    K(T('marco', 'ماركو'), 'jean', 'MCU', 10, 7, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'years', why: 'three years of training pass over the yard', keys: [
    K(R.years, 'prop:training', 'WS', 10, 18, 44, {push: 1.1, sy: 0.25}),
    K(T('years', 'التخرج'), ['eren2', 'mikasa2'], 'MS', -12, 11, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'graduation', why: 'graduation day assembly establishing', keys: [
    K(R.graduation, 'prop:training', 'WS', -8, 16, 44, {push: 1.1, sy: 0.25}),
    K(T('graduation', 'أفضل'), ['eren2', 'mikasa2', 'armin2'], 'FS', 10, 12, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'rank14', why: 'ranks 1-4 in spoken order: Mikasa, Reiner, Bertholdt, Annie', keys: [
    K(R.rank14, 'mikasa2', 'MS', -10, 9, 42, {push: 1.06}),
    K(T('rank14', 'براون'), 'reiner', 'MS', -8, 9, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06}),
    K(68.06, 'bertholdt', 'MS', -8, 9, 42, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.06}),
    K(69.40, 'annie', 'MS', -8, 9, 42, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'rank57', why: 'ranks 5-7: Eren, Jean, Marco (generic conservative figure)', keys: [
    K(R.rank57, 'eren2', 'MS', -10, 9, 42, {push: 1.06}),
    K(T('rank57', 'كيرشتاين'), 'jean', 'MS', -8, 9, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06}),
    K(76.28, ['jean', 'cadet'], 'MS', -10, 10, 42, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.05})]},
  {name: 'rank810', why: 'ranks 8-10: Connie, Sasha, Krista/Historia', keys: [
    K(R.rank810, 'connie', 'MS', -10, 9, 42, {push: 1.06}),
    K(T('rank810', 'وساشا'), 'sasha', 'MS', -8, 9, 42, {move: 'arc', lead: 0.3, dur: 0.9, push: 1.06}),
    K(80.5, 'historia', 'MS', -8, 9, 42, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'milestone', why: 'result as milestone: interactions across the yard', keys: [
    K(R.milestone, ['jean', 'eren2'], 'MS', -12, 10, 42, {push: 1.06}),
    K(T('milestone', 'أرقام'), ['connie', 'sasha'], 'MS', 12, 10, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'choice', why: 'branch choice ahead: trio facing the wall direction', keys: [
    K(R.choice, ['eren2', 'mikasa2', 'armin2'], 'MS', 14, 12, 42, {push: 1.06}),
    K(T('choice', 'الطريق'), 'eren2', 'MCU', -8, 7, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'decision', why: 'Eren pending decision close-up', keys: [
    K(R.decision, 'eren2', 'CU', 0, 6, 40, {push: 1.08}),
    K(T('decision', 'يبدل'), ['eren2', 'mikasa2'], 'MS', -10, 9, 42, {move: 'pullpush', lead: 0.3, dur: 1.0, push: 1.05})]},
  {name: 'who', why: 'wide group, focus settles on the composed cadet', keys: [
    K(R.who, ['eren2', 'mikasa2', 'armin2'], 'MS', -8, 11, 42, {push: 1.05}),
    K(T('who', 'السؤال'), 'annie', 'MCU', 10, 7, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.08})]},
  {name: 'cliff', why: 'pullback over the training ground to Part 08', keys: [
    K(R.cliff, ['annie', 'eren2', 'mikasa2'], 'MS', 0, 12, 42, {push: 1.05}),
    K(T('cliff', 'الثامن'), 'prop:training', 'WS', 8, 18, 44, {move: 'pullpush', lead: 0.4, dur: 1.3, push: 1.06, sy: 0.25})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
