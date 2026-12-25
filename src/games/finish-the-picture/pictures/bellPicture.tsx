import { Circle } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { Picture } from './picture.types';

export const bellPicture: Picture = {
  id: 'bell',
  lineColor: '#A86A00',
  shapes: [
    { outline: 'M200 65C140 65 120 115 118 180C115 240 95 265 68 292L200 292', color: '#FFD23F' },
  ],
  startDetails: (
    <>
      <Stroke path="M190 60C178 30 222 30 210 60" width={8} />
      <Circle cx={200} cy={316} r={19} fill="#A86A00" />
    </>
  ),
  sideDetails: (
    <>
      <Eye x={168} y={170} radius={17} />
      <Circle cx={142} cy={212} r={11} fill="#FF9CC6" />
    </>
  ),
  middleDetails: <Stroke path="M182 212Q200 232 218 212" width={6} />,
};
