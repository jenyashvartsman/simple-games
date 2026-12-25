import { Path } from 'react-native-svg';

import { hanoiTowerColors } from '../hanoiTowerColors';

/** Marks the Star Peg. 24 wide and 24 high, for use inside an Svg. */
export function PegStar() {
  return (
    <Path
      d="M12 3L14.7 8.7L21 9.5L16.4 13.8L17.6 20L12 17L6.4 20L7.6 13.8L3 9.5L9.3 8.7Z"
      fill={hanoiTowerColors.star}
      stroke={hanoiTowerColors.star}
      strokeWidth={2.5}
      strokeLinejoin="round"
    />
  );
}
