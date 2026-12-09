// AoT Part 02 light: day throughout; mood darkens for the home tragedy and the cliffhanger.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1: dust haze in the aftermath, heavier at the home, full darkening on the final question */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 21.25) return 0.1;
  if (t < 27.97) return 0.18;
  if (t < 51.55) return 0.28;
  if (t < 69.65) return 0.15;
  if (t < 85.63) return 0.22;
  return 0.22 + 0.4 * Math.min(1, (t - 85.63) / 8);
};
