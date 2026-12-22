import { Circle } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

type EyeProps = { x: number; y: number; radius: number };

/** An open eye. The pupil sits slightly low, so the block looks at the player. */
export function Eye({ x, y, radius }: EyeProps) {
  return (
    <>
      <Circle cx={x} cy={y} r={radius} fill="#FFFFFF" />
      <Circle cx={x} cy={y + radius * 0.12} r={radius * 0.55} fill={colors.ink} />
    </>
  );
}
