import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const kitePicture: Picture = {
  id: 'kite',
  lineColor: '#6B3FBF',
  shapes: [{ outline: 'M200 35L85 155L200 345', color: '#C3ACFF' }],
  startDetails: <Stroke path="M200 350C185 362 215 372 200 390" width={5} />,
  sideDetails: (
    <>
      <Eye x={168} y={150} radius={16} />
      <Circle cx={143} cy={182} r={9} fill="#FF9CC6" />
    </>
  ),
  middleDetails: (
    <>
      <Stroke path="M184 188Q200 204 216 188" width={6} />
      <Circle cx={200} cy={250} r={12} fill="#FFD23F" />
      <Circle cx={200} cy={85} r={12} fill="#FFD23F" />
    </>
  ),
};
