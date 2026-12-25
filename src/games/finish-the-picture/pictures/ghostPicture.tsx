import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const ghostPicture: Picture = {
  id: 'ghost',
  lineColor: '#6B5A9E',
  shapes: [
    { outline: 'M200 45C115 45 85 105 85 170L85 345L123 312L162 345L200 312', color: '#E9E4FF' },
  ],
  sideDetails: (
    <>
      <Eye x={165} y={150} radius={18} />
      <Circle cx={130} cy={192} r={13} fill="#FF9CC6" />
    </>
  ),
  middleDetails: <Stroke path="M176 196Q200 222 224 196" width={7} />,
};
