import { colors } from '@/shared/theme/theme';

import type { LevelColors } from '../game.types';

export const finishThePictureColors = {
  background: '#9A2A74',
  sheet: '#FFFDF8',
  middleLine: '#E3DAE6',
  guide: '#A596AD',
  undoButton: '#6B1850',
  star: colors.primary,
  emptyStar: '#6B1850',
} as const;

export const finishThePictureLevelColors: LevelColors = {
  selected: { background: '#6B1850', text: colors.textOnDark },
  unselected: { background: '#F9E6F2', text: '#6B1850' },
};
