// AoT Part 08 camera — continuous takes on the real voiceover timestamps (99.16s, gate passed).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  training: [[-15, 3, 1], [6, 4, 4]],
  rig: [[-16, 4, -3], [4, 5, 3]],
  harness: [[-12.5, 2, 0.6], [1.6, 2.2, 1.2]],
  wallMaria: [[6, 7, -14], [5, 6, 2]],
};
export const TAKES: Take[] = [
  {name: 'choice_moment', why: 'assembly after graduation, the moment of choice', keys: [
    K(R.choice_moment, 'prop:training', 'WS', 10, 18, 44, {push: 1.1, sy: 0.25}),
    K(T('choice_moment', 'القرار'), ['eren2', 'mikasa2', 'armin2'], 'MS', -12, 11, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'branches_intro', why: 'Shadis explains the three branches to the group', keys: [
    K(R.branches_intro, 'shadis', 'MS', -12, 10, 42, {push: 1.07}),
    K(T('branches_intro', 'ثلاثة'), ['shadis', 'eren2'], 'MS', 10, 9, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'police', why: 'Military Police: top-ten eligible front group', keys: [
    K(R.police, ['mikasa2', 'reiner', 'bertholdt', 'annie'], 'MS', -12, 11, 42, {push: 1.07}),
    K(T('police', 'المجندين'), 'mikasa2', 'MCU', 10, 7, 40, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'garrison', why: 'Garrison: backs toward the wall they will defend', keys: [
    K(R.garrison, ['eren2', 'mikasa2', 'armin2'], 'MS', 0, 14, 42, {push: 1.08}),
    K(T('garrison', 'الأسوار'), 'prop:wallMaria', 'WS', 8, 18, 44, {move: 'pullpush', lead: 0.4, dur: 1.2, push: 1.06, sy: 0.25})]},
  {name: 'survey', why: 'Survey Corps: trio steps toward beyond the walls', keys: [
    K(R.survey, ['eren2', 'mikasa2', 'armin2'], 'FS', -8, 13, 42, {push: 1.08}),
    K(T('survey', 'الاستطلاع'), 'eren2', 'MS', 10, 9, 42, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'eren_choice', why: 'Eren announces Survey Corps (close-up push-in)', keys: [
    K(R.eren_choice, 'eren2', 'CU', 0, 6, 40, {push: 1.09}),
    K(T('eren_choice', 'أعلن'), ['eren2', 'mikasa2'], 'MS', -10, 9, 42, {move: 'pullpush', lead: 0.3, dur: 1.0, push: 1.05})]},
  {name: 'mikasa_choice', why: 'Mikasa chooses the same path', keys: [
    K(R.mikasa_choice, 'mikasa2', 'CU', -6, 6, 40, {push: 1.08}),
    K(T('mikasa_choice', 'الطريق'), ['mikasa2', 'eren2'], 'MS', 10, 9, 42, {move: 'arc', lead: 0.25, dur: 0.9, push: 1.05})]},
  {name: 'armin_choice', why: 'Armin dreams of the outside world', keys: [
    K(R.armin_choice, 'armin2', 'CU', 8, 7, 40, {push: 1.08}),
    K(T('armin_choice', 'الخارجي'), ['armin2', 'mikasa2'], 'MS', -10, 9, 42, {move: 'pullpush', lead: 0.3, dur: 1.0, push: 1.05})]},
  {name: 'jean_choice', why: 'Jean reconsiders: safer path vs Eren determination', keys: [
    K(R.jean_choice, 'jean', 'MS', -12, 10, 42, {push: 1.07}),
    K(T('jean_choice', 'يفكر'), 'jean', 'MCU', 10, 7, 40, {move: 'dolly', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'newlife', why: 'new life begins: group interactions across the yard', keys: [
    K(R.newlife, ['jean', 'eren2'], 'MS', -12, 10, 42, {push: 1.06}),
    K(T('newlife', 'جديدة'), ['connie', 'sasha'], 'MS', 12, 10, 42, {move: 'arc', lead: 0.3, dur: 1.0, push: 1.06})]},
  {name: 'ready_q', why: 'whisper question: trio backs toward beyond the walls', keys: [
    K(R.ready_q, ['eren2', 'mikasa2', 'armin2'], 'MS', 0, 12, 42, {push: 1.05}),
    K(T('ready_q', 'مستعدين'), 'prop:wallMaria', 'WS', 6, 18, 44, {move: 'pullpush', lead: 0.3, dur: 1.2, push: 1.05, sy: 0.25})]},
  {name: 'cliff', why: 'pullback over the training ground to Part 09', keys: [
    K(R.cliff, ['annie', 'eren2', 'mikasa2'], 'MS', 0, 12, 42, {push: 1.05}),
    K(T('cliff', 'التاسع'), 'prop:training', 'WS', 8, 18, 44, {move: 'pullpush', lead: 0.4, dur: 1.3, push: 1.06, sy: 0.25})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
