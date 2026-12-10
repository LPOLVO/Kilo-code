// AoT Part 07 light: training daylight; darkening only for choice/decision/cliffhanger.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 90.48) return 0;
  if (t < 104.40) return 0.15;
  return 0.15 + 0.4 * Math.min(1, (t - 104.40) / 10);
};
