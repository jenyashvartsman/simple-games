import { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

import { BlockBody } from './BlockBody';
import { Eye } from './Eye';

/** Two eyes and a wide open laugh. */
export function YellowFace() {
  return (
    <>
      <BlockBody color="Yellow" />
      <Eye x={33} y={40} radius={11} />
      <Eye x={67} y={40} radius={11} />
      <Path d="M30 60H70Q68 82 50 82Q32 82 30 60Z" fill={colors.ink} />
      <Path d="M40 78Q50 68 60 78Q50 84 40 78Z" fill="#F0433A" />
    </>
  );
}
