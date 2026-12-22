import { Path } from 'react-native-svg';

import { BlockBody } from './BlockBody';
import { Eye } from './Eye';
import { FaceLine } from './FaceLine';

/** Two eyes and two big front teeth. */
export function BlueFace() {
  return (
    <>
      <BlockBody color="Blue" />
      <Eye x={34} y={38} radius={12} />
      <Eye x={66} y={38} radius={12} />
      <FaceLine d="M30 64H70" />
      <Path d="M40 66H50V77H40ZM51 66H61V77H51Z" fill="#FFFFFF" />
    </>
  );
}
