import { Circle, Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import type { Picture } from './picture.types';

export const snowmanPicture: Picture = {
  id: 'snowman',
  lineColor: '#3B7EA8',
  shapes: [
    {
      outline:
        'M200 45C150 45 122 78 122 112C122 135 133 152 148 162C105 180 72 215 72 262C72 322 130 355 200 355',
      color: '#D9F0FF',
    },
  ],
  guideDots: [
    { x: 200, y: 45 },
    { x: 240, y: 54 },
    { x: 270, y: 81 },
    { x: 278, y: 112 },
    { x: 252, y: 162 },
    { x: 285, y: 181 },
    { x: 314, y: 213 },
    { x: 328, y: 262 },
    { x: 319, y: 300 },
    { x: 293, y: 329 },
    { x: 255, y: 347 },
    { x: 200, y: 355 },
  ],
  sideDetails: <Circle cx={173} cy={98} r={8} fill={colors.ink} />,
  middleDetails: (
    <>
      <Path d="M194 112L194 126L250 122Z" fill="#FF8A1F" />
      <Stroke path="M180 138Q200 152 220 138" width={5} />
      <Circle cx={200} cy={205} r={8} fill={colors.ink} />
      <Circle cx={200} cy={245} r={8} fill={colors.ink} />
      <Circle cx={200} cy={285} r={8} fill={colors.ink} />
    </>
  ),
};
