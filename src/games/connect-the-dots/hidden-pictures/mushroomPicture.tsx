import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Circle cx={118} cy={140} r={20} fill="#FFFFFF" />
    <Circle cx={82} cy={192} r={11} fill="#FFFFFF" />
    <Eye x={176} y={268} radius={12} />
  </>
);

export const mushroomPicture: HiddenPicture = {
  id: 'mushroom',
  lineColor: '#A32A22',
  color: '#F0655A',
  dots: [
    [200, 42, 200, 23],
    [140, 53, 130, 37],
    [89, 86, 76, 73],
    [55, 136, 39, 126],
    [42, 194, 26, 204],
    [78, 226, 68, 242],
    [112, 226, 112, 245],
    [146, 226, 151, 208],
    [140, 281, 159, 281],
    [134, 336, 118, 346],
    [177, 355, 177, 374],
    [225, 355, 225, 374],
    [266, 336, 285, 336],
    [260, 281, 279, 281],
    [254, 226, 238, 216],
    [322, 226, 332, 242],
    [358, 194, 377, 194],
    [344, 134, 360, 124],
    [310, 84, 323, 71],
    [258, 52, 263, 34],
  ],
  details: (
    <>
      <Path d="M151 230H249L261 333C238 355 162 355 139 333Z" fill="#FFF0DA" />
      <Circle cx={200} cy={100} r={24} fill="#FFFFFF" />
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Circle cx={168} cy={196} r={13} fill="#FFFFFF" />
      <Circle cx={240} cy={180} r={15} fill="#FFFFFF" />
      <Stroke path="M184 296Q200 312 216 296" width={7} />
    </>
  ),
};
