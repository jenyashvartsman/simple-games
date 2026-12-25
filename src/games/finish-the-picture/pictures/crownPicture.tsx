import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const crownPicture: Picture = {
  id: 'crown',
  lineColor: '#A86A00',
  shapes: [{ outline: 'M200 80L150 190L65 105L90 310L200 310', color: '#FFD23F' }],
  guideDots: [
    { x: 200, y: 80 },
    { x: 219, y: 121 },
    { x: 238, y: 163 },
    { x: 250, y: 190 },
    { x: 282, y: 158 },
    { x: 314, y: 126 },
    { x: 335, y: 105 },
    { x: 330, y: 144 },
    { x: 325, y: 184 },
    { x: 321, y: 223 },
    { x: 316, y: 263 },
    { x: 310, y: 310 },
    { x: 271, y: 310 },
    { x: 231, y: 310 },
    { x: 200, y: 310 },
  ],
  sideDetails: (
    <>
      <Circle cx={130} cy={265} r={14} fill="#6FC3FF" />
      <Eye x={172} y={212} radius={12} />
    </>
  ),
  middleDetails: (
    <>
      <Circle cx={200} cy={265} r={17} fill="#F0433A" />
      <Stroke path="M189 233Q200 243 211 233" width={5} />
    </>
  ),
};
