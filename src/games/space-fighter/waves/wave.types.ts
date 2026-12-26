import type { WindowShape } from '@/shared/theme/useWindowShape';

/**
 * The Aliens of a Wave, one text per row: 1 to 5 is an Alien, a to e the same Alien with a Helmet,
 * and . a gap.
 */
export type WavePlan = readonly string[];

/** One group of Aliens. It is planned once for tall and once for wide windows. */
export type Wave = Readonly<Record<WindowShape, WavePlan>> & {
  /** Its plans leave room for the Big Alien, at the top in the middle. */
  hasBigAlien?: boolean;
};
