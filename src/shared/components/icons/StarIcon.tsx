import Svg, { Path } from 'react-native-svg';

import { colors } from '../../theme/theme';

type StarIconProps = { size?: number; color?: string };

export function StarIcon({ size = 16, color = colors.ink }: StarIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.200L12 17.300l-5.600 2.900 1.100-6.200L3 9.600l6.200-.9z"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={color}
      />
    </Svg>
  );
}
