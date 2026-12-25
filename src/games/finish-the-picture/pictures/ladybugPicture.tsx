import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import type { Picture } from './picture.types';

export const ladybugPicture: Picture = {
  id: 'ladybug',
  lineColor: '#35193E',
  shapes: [
    {
      outline: 'M138 138C130 85 160 55 200 55',
      area: 'M138 138C130 85 160 55 200 55L200 150Z',
      color: '#6A5272',
    },
    { outline: 'M200 120C110 120 62 180 62 238C62 312 125 355 200 355', color: '#F0554A' },
    {
      outline:
        'M154 240C154 253.2 143.2 264 130 264C116.8 264 106 253.2 106 240C106 226.8 116.8 216 130 216C143.2 216 154 226.8 154 240',
      color: '#6A5272',
    },
  ],
  startDetails: <Stroke path="M200 125V350" width={7} />,
  sideDetails: (
    <>
      <Eye x={172} y={92} radius={13} />
      <Circle cx={170} cy={315} r={13} fill={colors.ink} />
      <Circle cx={165} cy={170} r={11} fill={colors.ink} />
    </>
  ),
};
