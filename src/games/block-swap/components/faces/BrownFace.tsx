import { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

import { BlockBody } from './BlockBody';
import { FaceLine } from './FaceLine';

/** Sunglasses and a toothy grin. */
export function BrownFace() {
  return (
    <>
      <BlockBody color="Brown" />
      <Path
        d="M10 26H90V34Q88 54 70 54Q56 54 53 38H47Q44 54 30 54Q12 54 10 34Z"
        fill={colors.ink}
      />
      <FaceLine d="M22 40L30 32" color="#FFFFFF" />
      <FaceLine d="M62 40L70 32" color="#FFFFFF" />
      <Path d="M28 63H72Q71 81 50 81Q29 81 28 63Z" fill="#FFFFFF" />
      <Path d="M42 63V80M58 63V80" stroke={colors.ink} strokeWidth={3} />
    </>
  );
}
