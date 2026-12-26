import Svg, { Path } from 'react-native-svg';

import { colors } from '../../theme/theme';

type HintIconProps = { size?: number; color?: string };

/** A light bulb. */
export function HintIcon({ size = 28, color = colors.primary }: HintIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 17.5C9 14.5 6 13.5 6 9.5A6 6 0 0 1 18 9.5C18 13.5 15 14.5 15 17.5ZM10 21H14"
        stroke={color}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
