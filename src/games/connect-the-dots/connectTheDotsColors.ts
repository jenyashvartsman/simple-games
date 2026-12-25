import { colors } from '@/shared/theme/theme';

import type { LevelColors } from '../game.types';

export const connectTheDotsColors = {
  background: '#0B7A75',
  sheet: '#FFFDF8',
  dot: colors.ink,
  number: colors.ink,
  joinedNumber: '#8D7F95',
  wrongNumber: '#C4233B',
  glow: colors.primary,
  hintButton: '#064B48',
} as const;

export const connectTheDotsLevelColors: LevelColors = {
  selected: { background: '#064B48', text: colors.textOnDark },
  unselected: { background: '#DDF3F1', text: '#064B48' },
};
