import { Rect } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';
import { colors } from '@/shared/theme/theme';

import type { Picture } from './picture.types';

export const truckPicture: Picture = {
  id: 'truck',
  lineColor: '#1F3375',
  shapes: [
    { outline: 'M200 65L115 65L115 205L78 205L78 305L200 305', color: '#6F8FF0' },
    { outline: 'M200 98L148 98L148 165L200 165', color: '#D9F0FF' },
    {
      outline:
        'M138 255C138 266 129 275 118 275C107 275 98 266 98 255C98 244 107 235 118 235C129 235 138 244 138 255',
      color: '#FFD23F',
    },
  ],
  sideDetails: (
    <>
      <Rect x={92} y={311} width={42} height={30} rx={10} fill={colors.ink} />
      <Eye x={174} y={132} radius={14} />
    </>
  ),
  middleDetails: (
    <>
      <Stroke path="M168 250Q200 278 232 250" width={7} />
      <Rect x={152} y={316} width={96} height={18} rx={9} fill="#F0433A" />
    </>
  ),
};
