import { colors } from '@/shared/theme/theme';

import type { LevelColors } from '../game.types';

export const wordMixColors = {
  background: '#B93A2B',
  place: '#8C2519',
  placeOutline: '#E9A79C',
  letterTile: '#FFF4DC',
  letterTileEdge: '#E0C692',
  solvedTile: '#8FE3AE',
  solvedTileEdge: '#3FA766',
} as const;

export const wordMixLevelColors: LevelColors = {
  selected: { background: '#8C2519', text: colors.textOnDark },
  unselected: { background: '#FBE9E5', text: '#8C2519' },
};
