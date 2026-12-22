import { BlockBody } from './BlockBody';
import { Eye } from './Eye';
import { FaceLine } from './FaceLine';

/** A wink and a lopsided smile, in white because dark lines do not show here. */
export function NavyFace() {
  return (
    <>
      <BlockBody color="Navy" />
      <Eye x={32} y={38} radius={14} />
      <FaceLine d="M56 40H80" color="#FFFFFF" />
      <FaceLine d="M34 68Q58 80 70 60" color="#FFFFFF" />
    </>
  );
}
