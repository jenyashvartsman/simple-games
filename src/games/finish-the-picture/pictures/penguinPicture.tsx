import { Ellipse, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';

import type { Picture } from './picture.types';

export const penguinPicture: Picture = {
  id: 'penguin',
  lineColor: '#232E45',
  shapes: [
    {
      outline:
        'M200 50C140 50 118 100 115 150C72 185 58 240 66 272C84 268 95 255 103 240C105 305 135 345 200 345',
      color: '#5B7099',
    },
    { outline: 'M200 125C160 108 135 145 156 180C122 215 125 322 200 322', color: '#FFFFFF' },
  ],
  sideDetails: (
    <>
      <Eye x={174} y={150} radius={13} />
      <Ellipse cx={160} cy={352} rx={30} ry={11} fill="#FF8A1F" />
    </>
  ),
  middleDetails: <Path d="M182 172H218L200 198Z" fill="#FF8A1F" />,
};
