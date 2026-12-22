import { Circle, Path } from 'react-native-svg';

import { BlockBody } from './BlockBody';
import { FaceLine } from './FaceLine';

/** Happy closed eyes, rosy cheeks and a tongue sticking out. */
export function PinkFace() {
  return (
    <>
      <BlockBody color="Pink" />
      <FaceLine d="M20 42Q31 26 42 42" />
      <FaceLine d="M58 42Q69 26 80 42" />
      <Circle cx={21} cy={57} r={8} fill="#F0609A" />
      <Circle cx={79} cy={57} r={8} fill="#F0609A" />
      <Path d="M42 62H58V73Q58 81 50 81Q42 81 42 73Z" fill="#C22A22" />
      <FaceLine d="M34 61H66" />
    </>
  );
}
