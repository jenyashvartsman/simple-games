import { Circle, G, Path } from 'react-native-svg';

import { colors } from '@/shared/theme/theme';

const fur = '#E4E7EF';
const ear = '#C9CEDB';
const innerEar = '#F9B4CE';
const tail = '#F59BBE';
const nose = '#E8407F';

/** Shapes only, facing right: place it inside an Svg. It fits the view box "-70 -66 134 116". */
export function Mouse() {
  return (
    // Drawn facing left, then mirrored.
    <G transform="scale(-1 1)">
      <Path
        d="M38 22Q66 30 62 4Q60 -12 74 -12"
        fill="none"
        stroke={tail}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <Circle cx={-22} cy={-27} r={20} fill={ear} />
      <Circle cx={-22} cy={-27} r={11} fill={innerEar} />
      <Circle cx={18} cy={-29} r={20} fill={ear} />
      <Circle cx={18} cy={-29} r={11} fill={innerEar} />
      <Path d="M-52 14Q-40 -26 0 -26Q42 -26 42 12Q42 32 20 32H-30Q-46 30 -52 14Z" fill={fur} />
      <Circle cx={-26} cy={-2} r={5} fill={colors.ink} />
      <Circle cx={-4} cy={-2} r={5} fill={colors.ink} />
      <Circle cx={-52} cy={13} r={7} fill={nose} />
      <Path
        d="M-36 18Q-28 25 -20 18"
        fill="none"
        stroke={colors.ink}
        strokeWidth={3.5}
        strokeLinecap="round"
      />
    </G>
  );
}
