import { Circle, Ellipse, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import type { Picture } from './picture.types';

export const dogPicture: Picture = {
  id: 'dog',
  lineColor: '#7A4A22',
  shapes: [
    {
      outline:
        'M200 85C170 85 146 92 130 106C95 95 60 130 58 192C58 228 86 236 103 210C105 290 140 340 200 340',
      color: '#E8B878',
    },
  ],
  guideDots: [
    { x: 200, y: 85 },
    { x: 240, y: 90 },
    { x: 270, y: 106 },
    { x: 307, y: 112 },
    { x: 331, y: 142 },
    { x: 342, y: 192 },
    { x: 324, y: 225 },
    { x: 297, y: 210 },
    { x: 292, y: 253 },
    { x: 277, y: 294 },
    { x: 253, y: 323 },
    { x: 200, y: 340 },
  ],
  sideDetails: (
    <>
      <Eye x={160} y={180} radius={18} />
      <Circle cx={135} cy={235} r={12} fill="#FF9CC6" />
    </>
  ),
  middleDetails: (
    <>
      <Ellipse cx={200} cy={232} rx={20} ry={14} fill={colors.ink} />
      <Path d="M184 272H216V292C216 314 184 314 184 292Z" fill="#F0739C" />
      <Stroke path="M200 246V264M168 260Q184 280 200 264Q216 280 232 260" width={6} />
    </>
  ),
};
