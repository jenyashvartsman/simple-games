import { Circle } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import { brickBreakerColors } from '../brickBreakerColors';

/** The smiling Ball, 40 by 40. Shapes only, for use inside an Svg. */
export function BallFace() {
  return (
    <>
      <Circle cx={20} cy={20} r={20} fill={brickBreakerColors.ball} />
      <Circle cx={13} cy={16} r={3.6} fill={colors.ink} />
      <Circle cx={27} cy={16} r={3.6} fill={colors.ink} />
      <Stroke path="M12 25Q20 34 28 25" width={3.4} />
    </>
  );
}
