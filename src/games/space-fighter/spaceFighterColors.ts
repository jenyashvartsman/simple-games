import { colors } from '@/shared/theme/theme';

import type { LevelColors } from '../game.types';

export const spaceFighterColors = {
  background: '#2B3FA6',
  sky: '#0B1240',
  zap: colors.primary,
  helmet: { edge: '#E6F3FF', glass: '#BEE2FF', glint: '#FFFFFF' },
  /** How many hits the Big Alien still takes. */
  bigAlienBar: { left: colors.primary, gone: '#2B3FA6' },
  starPower: colors.primary,
  lifeBar: { full: '#F0433A', empty: '#7C8DEB' },
} as const;

export const spaceFighterLevelColors: LevelColors = {
  selected: { background: '#2B3FA6', text: colors.textOnDark },
  unselected: { background: '#E3E8FC', text: '#2B3FA6' },
};
