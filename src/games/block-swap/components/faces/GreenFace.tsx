import { BlockBody } from './BlockBody';
import { Eye } from './Eye';
import { FaceLine } from './FaceLine';

/** Four small eyes and a small smile. */
export function GreenFace() {
  return (
    <>
      <BlockBody color="Green" />
      <Eye x={35} y={24} radius={10} />
      <Eye x={65} y={24} radius={10} />
      <Eye x={35} y={48} radius={10} />
      <Eye x={65} y={48} radius={10} />
      <FaceLine d="M38 70Q50 80 62 70" />
    </>
  );
}
