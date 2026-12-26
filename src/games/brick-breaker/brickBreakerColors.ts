import { colors } from '@/shared/theme/theme';

import type { LevelColors } from '../game.types';

export const brickBreakerColors = {
  background: '#7D5A48',
  board: '#38261F',
  paddle: { face: '#FFFDF8', edge: '#DDCFC5' },
  ball: colors.primary,
  grayBrick: { face: '#A9A4B5', edge: '#7D778C' },
  /** While the Ball bounces off it. */
  hitGrayBrick: '#D6D2DF',
} as const;

/** In the order of the digits in the Board plans. */
export const brickColors = [
  { name: 'Red', face: '#F0433A', edge: '#B92A22' },
  { name: 'Yellow', face: '#FFD23F', edge: '#D9A514' },
  { name: 'Blue', face: '#1B9AD6', edge: '#11719F' },
  { name: 'Green', face: '#3DBE6B', edge: '#27894A' },
  { name: 'Pink', face: '#FF9CC6', edge: '#D96A9C' },
] as const;

export const brickBreakerLevelColors: LevelColors = {
  selected: { background: '#38261F', text: colors.textOnDark },
  unselected: { background: '#F5EBE4', text: '#38261F' },
};
