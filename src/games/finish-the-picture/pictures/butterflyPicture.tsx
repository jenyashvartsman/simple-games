import { Circle, Ellipse } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Mirrored } from '@/shared/art/Mirrored';
import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import type { Picture } from './picture.types';

const feeler = (
  <>
    <Stroke path="M196 125C190 95 172 78 152 72" width={7} />
    <Circle cx={152} cy={72} r={8} fill={colors.ink} />
  </>
);

/** Also used in the game picture. */
export const butterflyWingSpots = (
  <>
    <Circle cx={98} cy={130} r={22} fill="#FFD23F" />
    <Circle cx={118} cy={278} r={17} fill="#FF9CC6" />
  </>
);

export const butterflyPicture: Picture = {
  id: 'butterfly',
  lineColor: '#5B34C9',
  shapes: [
    {
      outline:
        'M200 165C170 80 70 40 45 105C28 160 80 205 125 207C75 215 55 290 100 325C145 352 185 290 200 245',
      color: '#B79CFF',
    },
  ],
  guideDots: [
    { x: 200, y: 165 },
    { x: 220, y: 127 },
    { x: 249, y: 97 },
    { x: 287, y: 76 },
    { x: 328, y: 76 },
    { x: 355, y: 105 },
    { x: 354, y: 149 },
    { x: 330, y: 184 },
    { x: 275, y: 207 },
    { x: 322, y: 251 },
    { x: 322, y: 293 },
    { x: 300, y: 325 },
    { x: 255, y: 325 },
    { x: 225, y: 296 },
    { x: 200, y: 245 },
  ],
  startDetails: (
    <>
      <Ellipse cx={200} cy={200} rx={17} ry={82} fill={colors.ink} />
      {feeler}
      <Mirrored>{feeler}</Mirrored>
    </>
  ),
  sideDetails: (
    <>
      {butterflyWingSpots}
      <Eye x={189} y={140} radius={8} />
    </>
  ),
};
