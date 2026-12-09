// AoT Part 04 light: clear training daylight; darkening only for frustration/mystery/cliffhanger.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 58.46) return 0;
  if (t < 67.68) return 0.12;
  if (t < 80.18) return 0.22;
  return 0.22 + 0.4 * Math.min(1, (t - 80.18) / 6);
};
