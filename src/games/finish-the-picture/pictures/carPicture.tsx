import { Rect } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import type { Picture } from './picture.types';

export const carPicture: Picture = {
  id: 'car',
  lineColor: '#7A2A12',
  shapes: [
    { outline: 'M200 85L128 85L95 170L52 185L52 295L200 295', color: '#FF8A5C' },
    { outline: 'M200 112L146 112L126 170L200 170', color: '#BDE6FF' },
    {
      outline:
        'M115 232C115 243 106 252 95 252C84 252 75 243 75 232C75 221 84 212 95 212C106 212 115 221 115 232',
      color: '#FFE58A',
    },
  ],
  sideDetails: (
    <>
      <Rect x={72} y={300} width={52} height={42} rx={10} fill={colors.ink} />
      <Eye x={168} y={143} radius={15} />
    </>
  ),
  middleDetails: <Stroke path="M160 245Q200 275 240 245" width={7} />,
};
