import { Circle, Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import type { Picture } from './picture.types';

const steel = '#1C5E93';

export const rocketPicture: Picture = {
  id: 'rocket',
  lineColor: steel,
  shapes: [
    {
      outline: 'M200 40C150 85 130 145 130 205L130 240L80 295L80 340L145 310L200 310',
      color: '#8FD3F7',
    },
  ],
  guideDots: [
    { x: 200, y: 40 },
    { x: 229, y: 72 },
    { x: 251, y: 111 },
    { x: 264, y: 151 },
    { x: 270, y: 205 },
    { x: 270, y: 240 },
    { x: 296, y: 268 },
    { x: 320, y: 295 },
    { x: 320, y: 340 },
    { x: 255, y: 310 },
    { x: 200, y: 310 },
  ],
  sideDetails: (
    <>
      <Path d="M200 322L165 322Q168 355 200 385" fill="#FF8A1F" />
      <Path d="M200 322L183 322Q184 342 200 360" fill="#FFD23F" />
    </>
  ),
  middleDetails: (
    <>
      <Circle cx={200} cy={170} r={38} fill={steel} />
      <Circle cx={200} cy={170} r={28} fill="#FFFFFF" />
      <Circle cx={190} cy={167} r={4.5} fill={colors.ink} />
      <Circle cx={210} cy={167} r={4.5} fill={colors.ink} />
      <Stroke path="M190 179Q200 188 210 179" width={4} />
    </>
  ),
};
