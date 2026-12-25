import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const starPicture: Picture = {
  id: 'star',
  lineColor: '#B97400',
  shapes: [{ outline: 'M200 45L159 148L48 156L133 227L106 334L200 275', color: '#FFD23F' }],
  sideDetails: (
    <>
      <Eye x={168} y={175} radius={16} />
      <Circle cx={143} cy={203} r={10} fill="#FF9CC6" />
    </>
  ),
  middleDetails: <Stroke path="M183 208Q200 226 217 208" width={6} />,
};
