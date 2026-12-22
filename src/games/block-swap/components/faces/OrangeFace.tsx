import { BlockBody } from './BlockBody';
import { Eye } from './Eye';
import { FaceLine } from './FaceLine';

/** Grumpy eyebrows and a zigzag mouth. */
export function OrangeFace() {
  return (
    <>
      <BlockBody color="Orange" />
      <Eye x={32} y={43} radius={11} />
      <Eye x={68} y={43} radius={11} />
      <FaceLine d="M18 22L42 33" />
      <FaceLine d="M82 22L58 33" />
      <FaceLine d="M26 72L34 64L42 72L50 64L58 72L66 64L74 72" />
    </>
  );
}
