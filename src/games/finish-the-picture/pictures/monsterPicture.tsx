import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';

import type { Picture } from './picture.types';

export const monsterPicture: Picture = {
  id: 'monster',
  lineColor: '#0F5E63',
  shapes: [
    {
      outline:
        'M200 100C185 100 170 102 158 107L118 42L112 138C58 190 68 300 88 352L145 315L200 352',
      color: '#5FD0C5',
    },
    { outline: 'M200 228L132 228C132 275 165 298 200 298', color: '#8C2550' },
  ],
  sideDetails: (
    <>
      <Path d="M150 233H176L163 252Z" fill="#FFFFFF" />
      <Circle cx={105} cy={235} r={11} fill="#FF9CC6" />
    </>
  ),
  middleDetails: (
    <>
      <Eye x={200} y={165} radius={34} />
      <Path d="M187 233H213L200 252Z" fill="#FFFFFF" />
    </>
  ),
};
