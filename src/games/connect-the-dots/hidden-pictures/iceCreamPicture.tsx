import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Eye x={165} y={120} radius={15} />
    <Circle cx={138} cy={148} r={10} fill="#FF7FB0" />
  </>
);

export const iceCreamPicture: HiddenPicture = {
  id: 'iceCream',
  lineColor: '#A3476F',
  color: '#FFB3D1',
  dots: [
    [200, 372, 216, 382],
    [118, 212, 134, 202],
    [78, 158, 62, 168],
    [95, 95, 79, 86],
    [145, 52, 136, 36],
    [205, 34, 205, 15],
    [262, 56, 272, 40],
    [305, 98, 318, 85],
    [322, 158, 341, 158],
    [282, 212, 266, 202],
  ],
  details: (
    <>
      <Path d="M200 366L122 214H278Z" fill="#E8AE62" />
      <Stroke
        path="M147 218L226 316M190 218L246 280M253 218L174 316M210 218L154 280"
        width={5}
        color="#B87A33"
      />
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Stroke path="M180 148Q200 168 220 148" width={7} />
    </>
  ),
};
