// AoT Part 01 light story: full day, darkening only for the reveal and the cliffhanger.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none): slight tension at the Titan reveal, full darkening on the final question */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 39.48) return 0;
  if (t < 44.44) return 0.18 * ((t - 39.48) / 4.96);
  if (t < 64.51) return 0.12;
  return 0.12 + 0.45 * Math.min(1, (t - 64.51) / 6);
};
