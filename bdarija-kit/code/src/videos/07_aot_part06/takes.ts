// AoT Part 06 camera — continuous takes on the real voiceover timestamps (116.77s, gate passed, no waiver).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  training: [[-15, 3, 1], [6, 4, 4]],
  rig: [[-16, 4, -3], [4, 5, 3]],
  harness: [[-12.5, 2, 0.6], [1.6, 2.2, 1.2]],
};
export const TAKES: Take[] = [
  {name: 'success', why: 'Eren after first success, push to face (Part 05 ending continuity)', keys: [
    K(R.success, 'eren2', 'MS', -12, 10, 42, {push: 1.08}),
    K(T('success', 'يحقق'), 'eren2', 'MCU', -6, 7, 40, {move: 'dolly', lead: 0.3, dur: 0.9, push: 1.07})]},
  {name: 'journey', why: 'wide camp reveal, cadets preparing', keys: [
    K(R.journey, 'prop:training', 'WS', 10, 18, 44, {push: 1.1, sy: 0.25}),
    K(T('journey', 'البداية'), ['eren2', 'mikasa2'], 'MS', -12, 11, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'corps', why: 'the 104th together, wide cinematic group', keys: [
    K(R.corps, ['eren2', 'mikasa2', 'armin2', 'jean'], 'FS', -8, 14, 42, {push: 1.08}),
    K(T('corps', 'خاصهم'), ['eren2', 'mikasa2', 'armin2', 'jean'], 'MS', 8, 12, 42, {move: 'pullpush', lead: 0.4, dur: 1.2, push: 1.06})]},
  {name: 'discipline', why: 'coordinated groups at the rig', keys: [
    K(R.discipline, 'prop:rig', 'WS', -12, 14, 44, {push: 1.08, sy: 0.25}),
    K(T('discipline', 'التعاون'), ['eren2', 'mikasa2', 'armin2'], 'MS', 12, 10, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'mikasa', why: 'Mikasa standout exercise', keys: [
    K(R.mikasa, 'mikasa2', 'MS', -10, 10, 42, {push: 1.07}),
    K(T('mikasa', 'الاستثنائية'), 'mikasa2', 'MCU', 8, 7, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'armin', why: 'Armin observing/analyzing', keys: [
    K(R.armin, 'armin2', 'MS', 10, 9, 42, {push: 1.06}),
    K(T('armin', 'والتحليل'), 'armin2', 'CU', 14, 6, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.07})]},
  {name: 'eren', why: 'Eren refuses to give up (Part 05 pattern)', keys: [
    K(R.eren, 'eren2', 'MS', 14, 10, 42, {push: 1.07}),
    K(T('eren', 'يستسلم'), 'eren2', 'CU', 8, 6, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.07})]},
  {name: 'jean', why: 'Jean confident intro', keys: [
    K(R.jean, 'jean', 'MS', -10, 10, 42, {push: 1.07}),
    K(T('jean', 'رأيو'), 'jean', 'MCU', 8, 7, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'connie', why: 'Connie light moment', keys: [
    K(R.connie, 'connie', 'MS', -10, 10, 42, {push: 1.07}),
    K(T('connie', 'المرح'), 'connie', 'MCU', 8, 7, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'sasha', why: 'Sasha lighthearted moment', keys: [
    K(R.sasha, 'sasha', 'MS', -10, 10, 42, {push: 1.07}),
    K(T('sasha', 'ومضحكة'), 'sasha', 'MCU', 8, 7, 40, {move: 'dolly', lead: 0.25, dur: 0.8, push: 1.06})]},
  {name: 'girls', why: 'Annie/Historia/Ymir introductions', keys: [
    K(R.girls, 'annie', 'MS', 10, 10, 42, {push: 1.07}),
    K(T('girls', 'وقدرات'), ['annie', 'historia', 'ymir'], 'MS', -12, 10, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'reiner', why: 'Reiner intro, strong calm presence (low angle)', keys: [
    K(R.reiner, 'reiner', 'MS', 10, -4, 40, {push: 1.08}),
    K(T('reiner', 'براون'), ['reiner', 'bertholdt'], 'MS', -12, 9, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'bertholdt', why: 'Bertholdt intro, tall reserved', keys: [
    K(R.bertholdt, 'bertholdt', 'MS', -10, 10, 42, {push: 1.07}),
    K(T('bertholdt', 'هوفر'), ['bertholdt', 'reiner'], 'MS', 12, 9, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'friendships', why: 'friendships and rivalries across the yard', keys: [
    K(R.friendships, ['jean', 'eren2'], 'MS', -12, 10, 42, {push: 1.06}),
    K(T('friendships', 'صداقات'), ['connie', 'sasha'], 'MS', 12, 10, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'who', why: 'wide group, focus settles on the composed cadet', keys: [
    K(R.who, ['eren2', 'mikasa2', 'armin2'], 'MS', -8, 11, 42, {push: 1.05}),
    K(T('who', 'الأقوى'), 'annie', 'MCU', 10, 7, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.08})]},
  {name: 'cliff', why: 'pullback over the training ground to Part 07', keys: [
    K(R.cliff, ['annie', 'eren2', 'mikasa2'], 'MS', 0, 12, 42, {push: 1.05}),
    K(T('cliff', 'طويل'), 'prop:training', 'WS', 8, 18, 44, {move: 'pullpush', lead: 0.4, dur: 1.3, push: 1.06, sy: 0.25})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
