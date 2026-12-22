import Svg, { Path } from 'react-native-svg';

import { colors } from '../../theme/theme';

type StartIconProps = { size?: number; color?: string };

export function StartIcon({ size = 28, color = colors.ink }: StartIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 4l15 8-15 8z"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={color}
      />
    </Svg>
  );
}
