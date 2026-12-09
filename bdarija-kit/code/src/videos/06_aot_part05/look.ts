// AoT Part 05 light: grey disappointment -> clear daylight success -> dark cliffhanger.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 8.78) return 0.2;
  if (t < 21.64) return 0.1;
  if (t < 62.14) return 0.0;
  if (t < 75.40) return 0.15;
  return 0.15 + 0.4 * Math.min(1, (t - 75.40) / 4.5);
};
