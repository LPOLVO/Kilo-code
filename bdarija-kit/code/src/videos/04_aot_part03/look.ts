// AoT Part 03 light: grey aftermath → camp gloom → clear training daylight → dark cliffhanger.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 12.46) return 0.22;
  if (t < 36.16) return 0.12;
  if (t < 49.98) return 0.16;
  if (t < 71.92) return 0.05;
  if (t < 90.60) return 0.0;
  return 0.45 * Math.min(1, (t - 90.60) / 9);
};
