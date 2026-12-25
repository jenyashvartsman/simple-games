import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const pearPicture: Picture = {
  id: 'pear',
  lineColor: '#5A7A12',
  shapes: [
    {
      outline: 'M200 80C160 80 150 115 145 155C135 205 75 215 75 275C75 328 130 355 200 350',
      color: '#C5E86C',
    },
  ],
  startDetails: (
    <>
      <Stroke path="M200 76C198 60 204 48 212 36" width={8} color="#6B3F1D" />
      <Path d="M212 58C232 36 262 36 274 44C262 72 236 78 212 58Z" fill="#3DBE6B" />
    </>
  ),
  sideDetails: (
    <>
      <Eye x={165} y={235} radius={18} />
      <Circle cx={125} cy={275} r={13} fill="#FF9CC6" />
    </>
  ),
  middleDetails: <Stroke path="M180 272Q200 292 220 272" width={6} />,
};
