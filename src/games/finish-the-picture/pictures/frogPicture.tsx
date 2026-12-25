import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import type { Picture } from './picture.types';

export const frogPicture: Picture = {
  id: 'frog',
  lineColor: '#17683A',
  shapes: [
    {
      outline:
        'M200 128C188 128 178 126 168 120C160 65 90 65 86 125C86 136 89 146 95 154C40 205 50 330 200 330',
      color: '#6BD389',
    },
  ],
  guideDots: [
    { x: 200, y: 128 },
    { x: 232, y: 120 },
    { x: 252, y: 86 },
    { x: 288, y: 83 },
    { x: 314, y: 125 },
    { x: 305, y: 154 },
    { x: 328, y: 188 },
    { x: 336, y: 229 },
    { x: 325, y: 271 },
    { x: 298, y: 302 },
    { x: 261, y: 321 },
    { x: 200, y: 330 },
  ],
  sideDetails: (
    <>
      <Eye x={127} y={122} radius={26} />
      <Circle cx={188} cy={195} r={5} fill={colors.ink} />
      <Circle cx={100} cy={235} r={15} fill="#FF9CC6" />
    </>
  ),
  middleDetails: <Stroke path="M125 230Q200 300 275 230" width={7} />,
};
