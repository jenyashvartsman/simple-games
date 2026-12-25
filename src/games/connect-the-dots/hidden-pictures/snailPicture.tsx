import { Circle, Path } from 'react-native-svg';

import { Eye } from '@/shared/art/Eye';
import { Stroke } from '@/shared/art/Stroke';

import type { HiddenPicture } from './hiddenPicture.types';

export const snailPicture: HiddenPicture = {
  id: 'snail',
  lineColor: '#7A4A25',
  color: '#FFE0A3',
  dots: [
    [60, 116, 46, 124],
    [94, 112, 109, 112],
    [106, 180, 115, 165],
    [130, 232, 145, 232],
    [144, 174, 135, 159],
    [186, 126, 172, 126],
    [242, 104, 228, 96],
    [298, 120, 313, 120],
    [336, 164, 351, 164],
    [346, 222, 365, 222],
    [328, 276, 347, 276],
    [384, 332, 384, 347],
    [320, 350, 338, 361],
    [280, 350, 289, 365],
    [240, 350, 249, 365],
    [160, 350, 178, 361],
    [96, 332, 105, 347],
    [60, 286, 51, 301],
    [44, 236, 29, 251],
    [56, 180, 38, 191],
  ],
  details: (
    <>
      <Path
        d="M130 232L144 174L186 126L242 104L298 120L336 164L346 222L328 276L290 304H190L150 280Z"
        fill="#FF9A5C"
      />
      <Stroke path="M150 280L190 304H290L328 276" width={8} color="#7A4A25" />
      <Stroke
        path="M238 214Q252 198 262 216Q266 244 236 246Q202 242 206 204Q216 162 260 168Q306 180 302 232Q292 272 248 278"
        width={9}
        color="#C2500A"
      />
      <Eye x={77} y={134} radius={16} />
      <Circle cx={80} cy={268} r={10} fill="#FFB08A" />
      <Stroke path="M62 238Q78 254 96 242" width={6} />
    </>
  ),
};
