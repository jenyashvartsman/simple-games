import { Circle, Rect } from 'react-native-svg';

import type { Picture } from './picture.types';

export const giftPicture: Picture = {
  id: 'gift',
  lineColor: '#8A1F3D',
  shapes: [
    { outline: 'M200 162L70 162L70 345L200 345', color: '#7ED0F5' },
    { outline: 'M200 112L50 112L50 162L200 162', color: '#A9E3FF' },
    { outline: 'M200 106C172 45 108 28 102 65C98 100 160 110 200 106', color: '#FF6B7A' },
  ],
  sideDetails: (
    <>
      <Circle cx={110} cy={205} r={10} fill="#FFFFFF" />
      <Circle cx={148} cy={250} r={10} fill="#FFFFFF" />
      <Circle cx={110} cy={300} r={10} fill="#FFFFFF" />
    </>
  ),
  middleDetails: (
    <>
      <Rect x={180} y={117} width={40} height={223} rx={4} fill="#FF6B7A" />
      <Rect x={182} y={88} width={36} height={32} rx={12} fill="#8A1F3D" />
    </>
  ),
};
