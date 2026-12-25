import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Eye x={170} y={200} radius={15} />
    <Circle cx={162} cy={232} r={8} fill="#FF7A5C" />
  </>
);

export const carrotPicture: HiddenPicture = {
  id: 'carrot',
  lineColor: '#B34A08',
  color: '#FF9A3D',
  dots: [
    [200, 26, 215, 26],
    [226, 98, 230, 83],
    [290, 60, 305, 60],
    [272, 152, 287, 152],
    [250, 264, 265, 264],
    [200, 374, 215, 374],
    [150, 264, 141, 279],
    [128, 152, 119, 167],
    [110, 60, 101, 75],
    [174, 98, 165, 83],
  ],
  details: (
    <>
      <Path d="M200 26L226 98L290 60L272 152H128L110 60L174 98Z" fill="#5CC777" />
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Stroke path="M182 230Q200 248 218 230" width={7} />
      <Stroke path="M178 296H200M198 324H214" width={6} color="#D96A10" />
    </>
  ),
};
