import Svg, { Path } from 'react-native-svg';

import { colors } from '../../theme/theme';

type StopIconProps = { size?: number; color?: string };

export function StopIcon({ size = 28, color = colors.ink }: StopIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5.5 5.5l13 13M18.5 5.5l-13 13"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
