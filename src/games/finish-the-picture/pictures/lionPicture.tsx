import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const lionPicture: Picture = {
  id: 'lion',
  lineColor: '#8F4A12',
  shapes: [
    {
      outline:
        'M200 45C165 35 142 62 116 68C85 75 86 108 65 130C40 156 60 184 50 210C44 240 74 256 80 282C90 316 124 310 145 335C165 354 185 345 200 355',
      color: '#F08A2A',
    },
    { outline: 'M200 105C135 105 100 152 100 210C100 268 142 308 200 308', color: '#FFD98A' },
  ],
  sideDetails: (
    <>
      <Eye x={155} y={185} radius={18} />
      <Circle cx={130} cy={230} r={12} fill="#FF9CC6" />
    </>
  ),
  middleDetails: (
    <>
      <Path d="M182 222H218L200 242Z" fill="#8F4A12" />
      <Stroke path="M200 242V256M176 256Q188 274 200 256Q212 274 224 256" width={6} />
    </>
  ),
};
