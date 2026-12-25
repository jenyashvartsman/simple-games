import { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

type StrokeProps = { path: string; width: number; color?: string };

/** A drawn line with round ends. For use inside an Svg. */
export function Stroke({ path, width, color = colors.ink }: StrokeProps) {
  return (
    <Path
      d={path}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}
