import { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

type FaceLineProps = { d: string; color?: string };

/** A rounded line for mouths, closed eyes and eyebrows. */
export function FaceLine({ d, color = colors.ink }: FaceLineProps) {
  return (
    <Path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}
