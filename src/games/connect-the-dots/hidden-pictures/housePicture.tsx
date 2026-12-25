import { Circle, Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const housePicture: HiddenPicture = {
  id: 'house',
  lineColor: '#8A3B1E',
  color: '#FFC98A',
  dots: [
    [200, 46, 215, 46],
    [276, 111, 291, 111],
    [352, 176, 367, 176],
    [306, 176, 320, 190],
    [306, 348, 321, 348],
    [200, 348, 209, 363],
    [94, 348, 103, 363],
    [94, 176, 85, 191],
    [48, 176, 57, 191],
    [124, 111, 105, 111],
  ],
  details: (
    <>
      <Path d="M200 46L352 176H48Z" fill="#F0655A" />
      <Path d="M172 348V262H228V348Z" fill="#8A3B1E" />
      <Circle cx={216} cy={308} r={5} fill="#FFD23F" />
      <Path d="M118 206H156V246H118Z" fill="#8FD3F7" />
      <Path d="M244 206H282V246H244Z" fill="#8FD3F7" />
      <Stroke path="M137 206V246M118 226H156M263 206V246M244 226H282" width={5} color="#FFFFFF" />
      <Circle cx={200} cy={126} r={20} fill="#FFE9B8" />
    </>
  ),
};
