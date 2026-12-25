import { Ellipse, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const turtlePicture: Picture = {
  id: 'turtle',
  lineColor: '#17683A',
  shapes: [
    {
      outline:
        'M200 45C170 45 160 72 166 105C125 112 98 138 90 165C60 140 32 162 48 192C58 208 74 208 82 212C80 248 88 268 97 284C62 296 62 336 92 334C112 332 126 324 137 315C158 328 180 332 200 332',
      color: '#8FDDA8',
    },
  ],
  guideDots: [
    { x: 200, y: 45 },
    { x: 233, y: 68 },
    { x: 234, y: 105 },
    { x: 272, y: 119 },
    { x: 310, y: 165 },
    { x: 348, y: 158 },
    { x: 352, y: 192 },
    { x: 318, y: 212 },
    { x: 315, y: 256 },
    { x: 303, y: 284 },
    { x: 330, y: 314 },
    { x: 308, y: 334 },
    { x: 263, y: 315 },
    { x: 228, y: 329 },
    { x: 200, y: 332 },
  ],
  sideDetails: <Eye x={183} y={78} radius={10} />,
  middleDetails: (
    <>
      <Ellipse cx={200} cy={215} rx={82} ry={88} fill="#9A6240" />
      <Path d="M200 160L240 185V235L200 260L160 235V185Z" fill="#D9A066" />
      <Stroke
        path="M200 160V130M240 185L268 168M240 235L268 256M200 260V298M160 235L132 256M160 185L132 168"
        width={6}
        color="#D9A066"
      />
      <Stroke path="M191 96Q200 105 209 96" width={4} />
    </>
  ),
};
