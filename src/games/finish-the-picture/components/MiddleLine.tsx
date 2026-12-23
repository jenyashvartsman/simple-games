import { Path } from 'react-native-svg';

import { finishThePictureColors } from '../finishThePictureColors';

/** Shapes only, for use inside an Svg. */
export function MiddleLine() {
  return (
    <Path
      d="M200 14V386"
      stroke={finishThePictureColors.middleLine}
      strokeWidth={4}
      strokeDasharray="10 12"
      strokeLinecap="round"
    />
  );
}
