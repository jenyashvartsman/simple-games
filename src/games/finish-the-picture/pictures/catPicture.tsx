import { Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

const nose = '#E0457B';

export const catPicture: Picture = {
  id: 'cat',
  lineColor: '#A84E08',
  shapes: [
    {
      outline:
        'M200 118C180 115 165 116 150 122L92 55L80 170C62 215 72 270 110 305C138 330 170 340 200 340',
      color: '#FFB04A',
    },
  ],
  guideDots: [
    { x: 200, y: 118 },
    { x: 250, y: 122 },
    { x: 272, y: 96 },
    { x: 308, y: 55 },
    { x: 311, y: 85 },
    { x: 316, y: 128 },
    { x: 320, y: 170 },
    { x: 329, y: 214 },
    { x: 322, y: 257 },
    { x: 290, y: 305 },
    { x: 268, y: 321 },
    { x: 229, y: 337 },
    { x: 200, y: 340 },
  ],
  sideDetails: (
    <>
      <Eye x={150} y={205} radius={20} />
      <Stroke path="M130 262L88 254M130 278L92 286" width={5} />
      <Stroke path="M200 262Q184 282 168 268" width={6} />
    </>
  ),
  middleDetails: (
    <Path
      d="M187 244H213L200 260Z"
      fill={nose}
      stroke={nose}
      strokeWidth={6}
      strokeLinejoin="round"
    />
  ),
};
