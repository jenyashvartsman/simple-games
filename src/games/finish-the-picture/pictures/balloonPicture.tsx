import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const balloonPicture: Picture = {
  id: 'balloon',
  lineColor: '#14709E',
  shapes: [
    {
      outline: 'M200 45C120 45 78 100 78 160C78 230 140 280 184 296L170 322L200 322',
      color: '#6FC3FF',
    },
  ],
  startDetails: <Stroke path="M200 327C190 345 212 360 200 385" width={5} />,
  sideDetails: (
    <>
      <Eye x={165} y={150} radius={18} />
      <Circle cx={130} cy={190} r={12} fill="#FF9CC6" />
    </>
  ),
  middleDetails: <Stroke path="M180 192Q200 212 220 192" width={6} />,
};
