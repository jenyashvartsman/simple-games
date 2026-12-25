import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const pumpkinPicture: Picture = {
  id: 'pumpkin',
  lineColor: '#A84E08',
  shapes: [
    {
      outline:
        'M200 112C180 96 150 96 135 110C75 108 48 165 54 228C60 292 100 345 145 334C165 346 185 346 200 338',
      color: '#FF9A3D',
    },
  ],
  guideDots: [
    { x: 200, y: 112 },
    { x: 241, y: 100 },
    { x: 265, y: 110 },
    { x: 304, y: 119 },
    { x: 333, y: 150 },
    { x: 345, y: 190 },
    { x: 346, y: 228 },
    { x: 338, y: 268 },
    { x: 317, y: 306 },
    { x: 283, y: 333 },
    { x: 255, y: 334 },
    { x: 200, y: 338 },
  ],
  startDetails: <Stroke path="M200 108C198 85 206 68 222 58" width={13} color="#17683A" />,
  sideDetails: (
    <>
      <Eye x={153} y={205} radius={19} />
      <Stroke path="M112 145C88 190 90 260 116 300" width={6} color="#E0761A" />
      <Circle cx={140} cy={248} r={12} fill="#FFC07A" />
    </>
  ),
  middleDetails: <Stroke path="M165 262Q200 300 235 262" width={7} />,
};
