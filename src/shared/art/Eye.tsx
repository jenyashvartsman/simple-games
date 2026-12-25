import { Circle } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

type EyeProps = { x: number; y: number; radius: number };

/** For use inside an Svg. */
export function Eye({ x, y, radius }: EyeProps) {
  return (
    <>
      <Circle cx={x} cy={y} r={radius} fill="#FFFFFF" />
      <Circle cx={x} cy={y + 1} r={radius * 0.55} fill={colors.ink} />
      <Circle cx={x + radius * 0.2} cy={y - radius * 0.2} r={radius * 0.17} fill="#FFFFFF" />
    </>
  );
}
