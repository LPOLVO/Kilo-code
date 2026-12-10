// Part 09 camera: engine takes (one continuous take per shot, cut at shot starts).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {
  gate: [[0, 3.2, -17], [4.6, 3.6, 1.2]],
  titan: [[0, 11.5, -21.5], [6.5, 6.5, 3]],
  wall: [[0, 5.5, -18], [10, 5.5, 1.2]],
};
export const TAKES: Take[] = [
  {name: 'walk', why: 'follow cadets from behind on the road to Trost, slow push', keys: [
    K(0, ['eren', 'mikasa', 'armin'], 'FS', 0, 7, 38, {push: 1.07})]},
  {name: 'trost', why: 'wide gate/plaza establishing, push in', keys: [
    K(4.98, ['prop:gate'], 'WS', -10, 9, 38, {push: 1.07})]},
  {name: 'calm', why: 'medium group, push onto Eren excitement', keys: [
    K(10.10, ['eren', 'mikasa', 'armin'], 'MS', -14, 6, 38, {push: 1.1})]},
  {name: 'titan', why: 'low wide on wall, Titan rises over it', keys: [
    K(16.70, ['prop:titan'], 'WS', 0, -5, 40, {push: 1.15})]},
  {name: 'gate', why: 'wide on outer gate as it breaches', keys: [
    K(23.39, ['prop:gate'], 'WS', -18, 7, 38, {push: 1.1})]},
  {name: 'alarm', why: 'full shot cadets advance while crowd hurries past', keys: [
    K(32.97, ['eren', 'mikasa', 'armin'], 'FS', 16, 8, 38, {push: 1.06})]},
  {name: 'eren', why: 'medium close on Eren determination', keys: [
    K(43.27, ['eren'], 'MCU', 0, 5, 36, {push: 1.14})]},
  {name: 'react', why: 'arc from Mikasa/Armin to Eren/Jean', keys: [
    K(52.48, ['mikasa', 'armin'], 'MS', -12, 6, 38, {}),
    K(59.5, ['eren', 'jean'], 'MS', 12, 6, 38, {move: 'arc', lead: 0.5, dur: 1.4})]},
  {name: 'cliff', why: 'question wide: Titan over Trost', keys: [
    K(68.14, ['prop:titan'], 'WS', -8, 3, 40, {push: 1.05})]},
  {name: 'final', why: 'backs of cadets facing breached gate, push to cliffhanger', keys: [
    K(83.12, ['eren', 'mikasa', 'armin'], 'FS', 0, 10, 38, {push: 1.1})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
