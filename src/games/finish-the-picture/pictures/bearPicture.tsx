import { Circle, Ellipse } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import type { Picture } from './picture.types';

export const bearPicture: Picture = {
  id: 'bear',
  lineColor: '#6B3F1D',
  shapes: [
    {
      outline:
        'M200 95C180 93 160 97 145 103C125 65 70 75 72 120C73 140 85 155 97 162C60 230 85 340 200 340',
      color: '#C98A4B',
    },
  ],
  guideDots: [
    { x: 200, y: 95 },
    { x: 255, y: 103 },
    { x: 289, y: 80 },
    { x: 322, y: 95 },
    { x: 328, y: 120 },
    { x: 303, y: 162 },
    { x: 317, y: 202 },
    { x: 318, y: 244 },
    { x: 304, y: 285 },
    { x: 276, y: 317 },
    { x: 240, y: 335 },
    { x: 200, y: 340 },
  ],
  sideDetails: (
    <>
      <Circle cx={108} cy={118} r={15} fill="#FFE3B0" />
      <Eye x={150} y={190} radius={18} />
    </>
  ),
  middleDetails: (
    <>
      <Ellipse cx={200} cy={258} rx={46} ry={38} fill="#FFE3B0" />
      <Ellipse cx={200} cy={240} rx={16} ry={11} fill={colors.ink} />
      <Stroke path="M200 250V264M182 266Q191 280 200 266Q209 280 218 266" width={5} />
    </>
  ),
};
