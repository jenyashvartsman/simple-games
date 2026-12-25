import { Circle, Path, Rect } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const cakePicture: Picture = {
  id: 'cake',
  lineColor: '#8A3A5E',
  shapes: [
    { outline: 'M200 110L142 110L142 180L95 180L95 258L58 258L58 342L200 342', color: '#FFC1DB' },
    {
      outline: 'M95 206C105 232 132 232 145 206C155 232 187 232 200 206',
      area: 'M95 180L200 180L200 206C187 232 155 232 145 206C132 232 105 232 95 206Z',
      color: '#FFFFFF',
    },
  ],
  startDetails: (
    <>
      <Rect x={191} y={62} width={18} height={44} rx={4} fill="#6FC3FF" />
      <Path d="M200 24C186 42 190 56 200 56C210 56 214 42 200 24Z" fill="#FF8A1F" />
    </>
  ),
  sideDetails: (
    <>
      <Circle cx={100} cy={300} r={11} fill="#6FC3FF" />
      <Circle cx={150} cy={300} r={11} fill="#FFD23F" />
      <Eye x={177} y={143} radius={11} />
    </>
  ),
  middleDetails: (
    <>
      <Circle cx={200} cy={300} r={11} fill="#3DBE6B" />
      <Stroke path="M189 160Q200 170 211 160" width={5} />
    </>
  ),
};
