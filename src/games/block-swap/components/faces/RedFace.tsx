import { Eye } from './Eye';
import { FaceLine } from './FaceLine';

/** One big eye and a smile. */
export function RedFace() {
  return (
    <>
      <Eye x={50} y={38} radius={18} />
      <FaceLine d="M36 66Q50 78 64 66" />
    </>
  );
}
