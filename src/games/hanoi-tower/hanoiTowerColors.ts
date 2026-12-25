import { colors } from '@/shared/theme/theme';

import type { LevelColors } from '../game.types';

export const hanoiTowerColors = {
  background: '#4B3BB3',
  stand: '#2E2380',
  peg: '#E8AE62',
  base: '#8A4B22',
  star: colors.primary,
  softPegLight: 'rgba(255, 255, 255, 0.12)',
  brightPegLight: 'rgba(255, 255, 255, 0.3)',
  hintedRing: '#FFFFFF',
} as const;

/** Smallest Ring first: a Tower of N Rings uses the first N. */
export const ringColors = [
  { name: 'Red', face: '#F0433A', edge: '#B92A22' },
  { name: 'Yellow', face: '#FFD23F', edge: '#D9A514' },
  { name: 'Blue', face: '#1B9AD6', edge: '#11719F' },
  { name: 'Green', face: '#3DBE6B', edge: '#27894A' },
  { name: 'Pink', face: '#FF9CC6', edge: '#D96A9C' },
] as const;

export const hanoiTowerLevelColors: LevelColors = {
  selected: { background: '#2E2380', text: colors.textOnDark },
  unselected: { background: '#E9E6FB', text: '#2E2380' },
};
