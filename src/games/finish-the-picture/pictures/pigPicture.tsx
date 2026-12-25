import { Ellipse } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const pigPicture: Picture = {
  id: 'pig',
  lineColor: '#A83E68',
  shapes: [
    {
      outline:
        'M200 110C182 110 165 112 150 118C130 90 95 72 72 80C68 112 80 142 102 162C50 235 90 340 200 340',
      color: '#FFB3CC',
    },
  ],
  guideDots: [
    { x: 200, y: 110 },
    { x: 250, y: 118 },
    { x: 278, y: 91 },
    { x: 328, y: 80 },
    { x: 325, y: 118 },
    { x: 298, y: 162 },
    { x: 316, y: 197 },
    { x: 320, y: 241 },
    { x: 308, y: 281 },
    { x: 281, y: 314 },
    { x: 246, y: 333 },
    { x: 200, y: 340 },
  ],
  sideDetails: <Eye x={148} y={195} radius={18} />,
  middleDetails: (
    <>
      <Ellipse cx={200} cy={248} rx={46} ry={33} fill="#F0739C" />
      <Ellipse cx={184} cy={248} rx={7} ry={11} fill="#A83E68" />
      <Ellipse cx={216} cy={248} rx={7} ry={11} fill="#A83E68" />
      <Stroke path="M176 300Q200 318 224 300" width={6} />
    </>
  ),
};
