import Svg, { Path } from 'react-native-svg';

import { colors } from '../../theme/theme';

type StartOverIconProps = { size?: number; color?: string };

/** An arrow that goes round, back to the start. */
export function StartOverIcon({ size = 28, color = colors.textOnDark }: StartOverIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 5V10H9M4.5 10A8 8 0 1 1 4.3 14.5"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
