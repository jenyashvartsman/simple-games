import type { ComponentType } from 'react';
import Svg from 'react-native-svg';

import type { BlockColor } from '../logic/board.types';
import { BlueFace } from './faces/BlueFace';
import { BrownFace } from './faces/BrownFace';
import { GreenFace } from './faces/GreenFace';
import { NavyFace } from './faces/NavyFace';
import { OrangeFace } from './faces/OrangeFace';
import { PinkFace } from './faces/PinkFace';
import { PurpleFace } from './faces/PurpleFace';
import { RedFace } from './faces/RedFace';
import { WhiteFace } from './faces/WhiteFace';
import { YellowFace } from './faces/YellowFace';

const faces: Record<BlockColor, ComponentType> = {
  Red: RedFace,
  Yellow: YellowFace,
  Blue: BlueFace,
  Green: GreenFace,
  Purple: PurpleFace,
  Pink: PinkFace,
  Orange: OrangeFace,
  White: WhiteFace,
  Navy: NavyFace,
  Brown: BrownFace,
};

/** Fills the space it is given. */
export function BlockFace({ color }: { color: BlockColor }) {
  const Face = faces[color];

  return (
    <Svg width="100%" height="100%" viewBox="0 0 100 100">
      <Face />
    </Svg>
  );
}
