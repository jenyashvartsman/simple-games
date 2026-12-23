import { colors } from '@/shared/theme/theme';

import type { LevelColors } from '../game.types';

export const gardenMazeColors = {
  night: '#0B2A2E',
  hedge: '#3DB070',
  ground: '#0D3431',
  groundDot: '#2B6A5C',
  path: '#F8E2AE',
  visitedDot: '#C2410C',
  startOverButton: '#1B5650',
} as const;

export const gardenMazeLevelColors: LevelColors = {
  selected: { background: '#1C6243', text: colors.textOnDark },
  unselected: { background: '#E6F3EA', text: '#1C6243' },
};
