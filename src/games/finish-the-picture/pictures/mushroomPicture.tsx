import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const mushroomPicture: Picture = {
  id: 'mushroom',
  lineColor: '#A3271E',
  shapes: [
    {
      outline: 'M200 60C110 60 45 125 45 205L145 205C152 250 140 300 132 340L200 340',
      color: '#FF7A6B',
    },
  ],
  sideDetails: (
    <>
      <Circle cx={105} cy={150} r={20} fill="#FFFFFF" />
      <Circle cx={165} cy={105} r={13} fill="#FFFFFF" />
      <Eye x={177} y={245} radius={12} />
    </>
  ),
  middleDetails: (
    <>
      <Circle cx={200} cy={165} r={17} fill="#FFFFFF" />
      <Stroke path="M187 280Q200 293 213 280" width={5} />
    </>
  ),
};
