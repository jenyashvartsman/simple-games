import { Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const whalePicture: HiddenPicture = {
  id: 'whale',
  lineColor: '#1C5E93',
  color: '#7CC4F2',
  dots: [
    [42, 240, 24, 245],
    [53, 189, 37, 180],
    [87, 148, 74, 135],
    [133, 127, 128, 109],
    [185, 122, 185, 103],
    [248, 148, 258, 132],
    [300, 188, 310, 204],
    [322, 136, 335, 123],
    [268, 92, 252, 102],
    [332, 98, 350, 103],
    [380, 48, 380, 29],
    [384, 88, 365, 88],
    [388, 128, 370, 123],
    [354, 164, 335, 164],
    [357, 234, 376, 234],
    [325, 293, 338, 306],
    [265, 327, 270, 345],
    [200, 336, 200, 355],
    [131, 330, 126, 348],
    [69, 300, 53, 310],
  ],
  details: (
    <>
      <Eye x={112} y={222} radius={16} />
      <Stroke path="M62 272Q92 298 128 278" width={7} />
      <Path d="M180 262Q196 316 246 306Q238 268 180 262Z" fill="#1C5E93" />
      <Stroke
        path="M150 92V62M150 62Q146 38 122 42M150 62Q154 38 178 42"
        width={8}
        color="#7CC4F2"
      />
    </>
  ),
};
