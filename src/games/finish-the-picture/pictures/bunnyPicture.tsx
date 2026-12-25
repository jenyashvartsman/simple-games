import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const bunnyPicture: Picture = {
  id: 'bunny',
  lineColor: '#8A5A7A',
  shapes: [
    {
      outline:
        'M200 155C190 150 180 148 172 148C155 100 135 35 110 42C85 50 100 130 137 165C92 190 80 240 90 280C105 330 155 345 200 345',
      color: '#F6D9EA',
    },
  ],
  guideDots: [
    { x: 200, y: 155 },
    { x: 228, y: 148 },
    { x: 242, y: 108 },
    { x: 258, y: 71 },
    { x: 290, y: 42 },
    { x: 302, y: 79 },
    { x: 293, y: 117 },
    { x: 263, y: 165 },
    { x: 296, y: 195 },
    { x: 312, y: 233 },
    { x: 310, y: 280 },
    { x: 287, y: 318 },
    { x: 250, y: 338 },
    { x: 200, y: 345 },
  ],
  sideDetails: (
    <>
      <Eye x={153} y={228} radius={18} />
      <Circle cx={118} cy={272} r={14} fill="#FF9CC6" />
      <Stroke path="M200 275Q188 290 175 281" width={6} />
    </>
  ),
  middleDetails: <Path d="M187 256H213L200 272Z" fill="#E0457B" />,
};
