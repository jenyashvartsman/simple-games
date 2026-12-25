import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Eye x={166} y={186} radius={17} />
    <Circle cx={140} cy={220} r={10} fill="#FFAE5C" />
  </>
);

export const bellPicture: HiddenPicture = {
  id: 'bell',
  lineColor: '#A86A00',
  color: '#FFD23F',
  dots: [
    [200, 32, 186, 24],
    [226, 50, 241, 50],
    [226, 82, 241, 78],
    [270, 108, 285, 108],
    [294, 160, 309, 160],
    [302, 218, 317, 218],
    [318, 272, 333, 272],
    [354, 308, 369, 308],
    [292, 314, 301, 329],
    [232, 316, 250, 327],
    [200, 356, 219, 356],
    [168, 316, 159, 331],
    [108, 314, 123, 329],
    [46, 308, 61, 323],
    [82, 272, 63, 272],
    [98, 218, 79, 223],
    [106, 160, 88, 171],
    [130, 108, 111, 113],
    [174, 82, 155, 77],
    [174, 50, 155, 55],
  ],
  details: (
    <>
      <Path d="M168 316H232L200 356Z" fill="#D98E00" />
      <Path d="M82 272H318L354 308L292 314H108L46 308Z" fill="#FFB02E" />
      <Stroke path="M82 272H318" width={7} color="#A86A00" />
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Stroke path="M182 216Q200 236 218 216" width={7} />
    </>
  ),
};
