import { Circle } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

/** Two eyes and a smile, 60 wide and 30 high. For use inside an Svg. */
export function RingFace() {
  return (
    <>
      <Circle cx={20} cy={11} r={6.5} fill="#FFFFFF" />
      <Circle cx={40} cy={11} r={6.5} fill="#FFFFFF" />
      <Circle cx={21} cy={12} r={3.4} fill={colors.ink} />
      <Circle cx={41} cy={12} r={3.4} fill={colors.ink} />
      <Stroke path="M24 20Q30 26 36 20" width={2.8} />
    </>
  );
}
