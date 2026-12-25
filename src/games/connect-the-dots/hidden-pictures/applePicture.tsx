import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const applePicture: HiddenPicture = {
  id: 'apple',
  lineColor: '#A81E2C',
  color: '#FF6B6B',
  dots: [
    [190, 108, 190, 123],
    [182, 56, 168, 64],
    [208, 46, 223, 46],
    [212, 80, 227, 80],
    [216, 108, 231, 112],
    [254, 88, 245, 73],
    [304, 94, 319, 94],
    [342, 130, 357, 130],
    [354, 190, 369, 190],
    [336, 256, 355, 256],
    [302, 316, 321, 316],
    [256, 356, 275, 356],
    [202, 342, 211, 357],
    [148, 356, 166, 367],
    [102, 316, 98, 331],
    [66, 256, 57, 271],
    [50, 190, 35, 205],
    [62, 130, 44, 141],
    [100, 94, 81, 94],
    [150, 88, 132, 77],
  ],
  details: (
    <>
      <Path d="M190 108L182 56L208 46L212 80L216 108Z" fill="#8A5A30" />
      <Path d="M224 74C238 38 280 32 302 42C292 76 256 92 224 74Z" fill="#3DBE6B" />
      <Eye x={162} y={206} radius={19} />
      <Eye x={242} y={206} radius={19} />
      <Circle cx={122} cy={246} r={13} fill="#FFA3A3" />
      <Circle cx={282} cy={246} r={13} fill="#FFA3A3" />
      <Stroke path="M180 246Q202 270 224 246" width={7} />
      <Stroke path="M84 176Q90 142 114 128" width={9} color="#FFB5B5" />
    </>
  ),
};
