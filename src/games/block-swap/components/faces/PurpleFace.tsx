import { BlockBody } from './BlockBody';
import { Eye } from './Eye';
import { FaceLine } from './FaceLine';

/** Three eyes and a wavy mouth. */
export function PurpleFace() {
  return (
    <>
      <BlockBody color="Purple" />
      <Eye x={24} y={42} radius={9} />
      <Eye x={50} y={32} radius={11} />
      <Eye x={76} y={42} radius={9} />
      <FaceLine d="M34 66Q42 58 50 66T66 66" />
    </>
  );
}
