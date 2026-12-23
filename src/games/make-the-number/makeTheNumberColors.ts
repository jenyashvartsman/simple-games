import { colors } from '@/shared/theme/theme';

import type { LevelColors } from '../game.types';

export const makeTheNumberColors = {
  background: '#1D5FA8',
  place: '#123F75',
  placeOutline: '#9DC1E8',
  numberTile: '#FFFFFF',
  numberTileEdge: '#C3D5EA',
  solvedTile: '#8FE3AE',
  solvedTileEdge: '#3FA766',
  sign: '#FFC1DB',
} as const;

export const makeTheNumberLevelColors: LevelColors = {
  selected: { background: '#123F75', text: colors.textOnDark },
  unselected: { background: '#E5EEF8', text: '#123F75' },
};
