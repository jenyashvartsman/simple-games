import { Circle } from 'react-native-svg';

import type { Picture } from './picture.types';

export const treePicture: Picture = {
  id: 'tree',
  lineColor: '#17683A',
  shapes: [
    {
      outline: 'M200 45L125 145L155 145L90 240L128 240L55 325L172 325L172 362L200 362',
      color: '#3DBE6B',
    },
  ],
  sideDetails: (
    <>
      <Circle cx={160} cy={215} r={11} fill="#FF6B7A" />
      <Circle cx={120} cy={297} r={11} fill="#FFD23F" />
      <Circle cx={165} cy={285} r={11} fill="#6FC3FF" />
    </>
  ),
  middleDetails: (
    <>
      <Circle cx={200} cy={120} r={11} fill="#FFD23F" />
      <Circle cx={200} cy={250} r={11} fill="#FF9CC6" />
    </>
  ),
};
