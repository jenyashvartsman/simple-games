import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Eye x={160} y={170} radius={17} />
    <Circle cx={126} cy={206} r={12} fill="#FFB3BB" />
  </>
);

export const heartPicture: HiddenPicture = {
  id: 'heart',
  lineColor: '#B0203A',
  color: '#FF6F7D',
  dots: [
    [200, 116, 200, 101],
    [250, 62, 236, 62],
    [318, 66, 333, 66],
    [356, 132, 371, 132],
    [314, 236, 329, 236],
    [200, 350, 215, 350],
    [86, 236, 86, 251],
    [44, 132, 35, 147],
    [82, 66, 68, 70],
    [150, 62, 169, 62],
  ],
  details: (
    <>
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Stroke path="M178 208Q200 230 222 208" width={7} />
      <Stroke path="M92 128Q98 102 122 98" width={9} color="#FFC9CF" />
    </>
  ),
};
