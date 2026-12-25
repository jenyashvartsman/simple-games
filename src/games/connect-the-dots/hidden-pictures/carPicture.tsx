import { Circle, Path } from 'react-native-svg';

import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const carPicture: HiddenPicture = {
  id: 'car',
  lineColor: '#A32A22',
  color: '#F0655A',
  dots: [
    [34, 266, 43, 281],
    [38, 214, 24, 222],
    [66, 190, 52, 186],
    [112, 180, 103, 165],
    [146, 126, 132, 130],
    [184, 100, 170, 96],
    [238, 98, 229, 83],
    [278, 118, 293, 118],
    [310, 170, 314, 155],
    [350, 184, 369, 184],
    [368, 224, 377, 209],
    [366, 266, 385, 266],
    [326, 268, 335, 283],
    [306, 308, 325, 308],
    [264, 308, 273, 323],
    [246, 268, 237, 283],
    [158, 268, 176, 279],
    [138, 308, 157, 308],
    [96, 308, 105, 323],
    [76, 268, 67, 283],
  ],
  details: (
    <>
      <Path d="M132 178L160 136L188 120H204V178Z" fill="#C9ECFB" />
      <Path d="M222 178V118H236L264 132L288 178Z" fill="#C9ECFB" />
      <Path d="M76 268L96 308H138L158 268ZM246 268L264 308H306L326 268Z" fill="#35193E" />
      <Circle cx={117} cy={268} r={34} fill="#35193E" />
      <Circle cx={286} cy={268} r={34} fill="#35193E" />
      <Circle cx={117} cy={268} r={15} fill="#D5CEDC" />
      <Circle cx={286} cy={268} r={15} fill="#D5CEDC" />
      <Circle cx={56} cy={220} r={11} fill="#FFD23F" />
      <Stroke path="M226 204H246M213 186V240" width={6} color="#A32A22" />
    </>
  ),
};
