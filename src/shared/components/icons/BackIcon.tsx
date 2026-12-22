import Svg, { Path } from 'react-native-svg';

import { colors } from '../../theme/theme';

type BackIconProps = { size?: number; color?: string };

export function BackIcon({ size = 28, color = colors.ink }: BackIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 5l-7 7 7 7"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
