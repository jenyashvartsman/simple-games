import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import type { Picture } from './picture.types';

export const beePicture: Picture = {
  id: 'bee',
  lineColor: '#35193E',
  shapes: [
    { outline: 'M150 175C115 90 38 95 42 150C46 205 105 205 142 195', color: '#D6F0FF' },
    { outline: 'M200 85C150 85 132 145 132 215C132 290 165 345 200 350', color: '#FFD23F' },
    {
      outline: 'M134 195L200 195M135 245L200 245',
      area: 'M134 195L200 195L200 245L135 245Z',
      color: '#54305F',
    },
  ],
  startDetails: (
    <>
      <Stroke path="M192 86C186 62 176 50 160 46M208 86C214 62 224 50 240 46" width={6} />
      <Circle cx={160} cy={46} r={7} fill={colors.ink} />
      <Circle cx={240} cy={46} r={7} fill={colors.ink} />
    </>
  ),
  sideDetails: (
    <>
      <Eye x={173} y={140} radius={15} />
      <Stroke path="M147 292H200" width={12} />
    </>
  ),
  middleDetails: <Stroke path="M187 165Q200 178 213 165" width={5} />,
};
