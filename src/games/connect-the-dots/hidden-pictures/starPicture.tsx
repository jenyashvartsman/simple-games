import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Eye x={172} y={192} radius={14} />
    <Circle cx={150} cy={222} r={9} fill="#FFAE5C" />
  </>
);

export const starPicture: HiddenPicture = {
  id: 'star',
  lineColor: '#B36B00',
  color: '#FFD23F',
  dots: [
    [200, 38, 184, 29],
    [243, 146, 234, 162],
    [359, 153, 364, 135],
    [269, 227, 253, 218],
    [299, 340, 318, 340],
    [200, 278, 200, 259],
    [101, 340, 85, 350],
    [131, 227, 150, 227],
    [41, 153, 25, 162],
    [157, 146, 173, 156],
  ],
  details: (
    <>
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Stroke path="M180 222Q200 242 220 222" width={7} />
    </>
  ),
};
