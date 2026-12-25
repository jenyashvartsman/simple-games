import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

const steel = '#26506B';
const lamp = '#F0433A';

export const robotPicture: Picture = {
  id: 'robot',
  lineColor: steel,
  shapes: [
    {
      outline:
        'M200 75L112 75L112 180L165 180L165 208L95 208L95 235L48 235L48 300L95 300L95 345L200 345',
      color: '#9CC9DE',
    },
    { outline: 'M200 240L140 240L140 305L200 305', color: '#FFD23F' },
  ],
  startDetails: (
    <>
      <Stroke path="M200 72V45" width={8} color={steel} />
      <Circle cx={200} cy={40} r={12} fill={lamp} />
    </>
  ),
  sideDetails: (
    <>
      <Eye x={155} y={122} radius={18} />
      <Circle cx={170} cy={272} r={9} fill={lamp} />
    </>
  ),
  middleDetails: (
    <>
      <Circle cx={200} cy={272} r={9} fill="#3DBE6B" />
      <Stroke path="M170 156H230" width={7} />
    </>
  ),
};
