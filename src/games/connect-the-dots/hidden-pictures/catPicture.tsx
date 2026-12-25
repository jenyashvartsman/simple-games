import { Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

/** Details of the left half, shown on both sides. */
const sideDetails = (
  <>
    <Path d="M92 62L80 108L118 92Z" fill="#FFD9DF" />
    <Eye x={146} y={196} radius={22} />
    <Stroke path="M66 238L104 242M82 270L112 260" width={5} />
  </>
);

export const catPicture: HiddenPicture = {
  id: 'cat',
  lineColor: '#A85A12',
  color: '#FFB35C',
  dots: [
    [200, 104, 191, 89],
    [240, 104, 231, 89],
    [276, 78, 262, 74],
    [320, 38, 335, 38],
    [336, 100, 351, 100],
    [348, 160, 363, 160],
    [350, 216, 365, 216],
    [330, 270, 345, 270],
    [295, 312, 310, 312],
    [248, 340, 267, 345],
    [200, 350, 218, 361],
    [152, 340, 167, 355],
    [105, 312, 109, 327],
    [70, 270, 61, 285],
    [50, 216, 35, 231],
    [52, 160, 34, 171],
    [64, 100, 46, 111],
    [80, 38, 99, 38],
    [124, 78, 128, 63],
    [160, 104, 160, 89],
  ],
  details: (
    <>
      <Stroke path="M200 122V152M176 126V146M224 126V146" width={9} color="#E0852A" />
      {sideDetails}
      <Mirrored>{sideDetails}</Mirrored>
      <Path d="M186 232H214L200 248Z" fill="#FF7F93" />
      <Stroke path="M200 248V260M176 268Q190 278 200 260Q210 278 224 268" width={6} />
    </>
  ),
};
