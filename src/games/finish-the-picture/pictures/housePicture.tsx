import { Circle, Rect } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

const wood = '#A8480F';

export const housePicture: Picture = {
  id: 'house',
  lineColor: wood,
  shapes: [{ outline: 'M200 60L48 190L85 190L85 340L200 340', color: '#FFB04A' }],
  sideDetails: (
    <>
      <Rect x={108} y={205} width={46} height={46} rx={8} fill="#BDE6FF" />
      <Stroke path="M131 205V251M108 228H154" width={5} color="#FFFFFF" />
    </>
  ),
  middleDetails: (
    <>
      <Rect x={172} y={250} width={56} height={90} rx={10} fill={wood} />
      <Circle cx={214} cy={298} r={5} fill="#FFD23F" />
    </>
  ),
};
