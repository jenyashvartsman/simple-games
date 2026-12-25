import { memo } from 'react';

import { Stroke } from '@/shared/art/Stroke';

import type { Line } from '../logic/drawing.types';
import { lineWidth } from './Outlines';

/** A smooth path: it curves through the middle of each pair of points. */
function findLinePath(line: Line): string {
  const [start, ...others] = line;
  const end = others.pop();
  // Too short to be seen without its round ends, so a tap leaves a dot.
  if (!end) return `M${start.x} ${start.y}h0.1`;

  const curves = others.map(({ x, y }, index) => {
    const next = others[index + 1] ?? end;
    return `Q${x} ${y} ${(x + next.x) / 2} ${(y + next.y) / 2}`;
  });
  return `M${start.x} ${start.y}${curves.join('')}L${end.x} ${end.y}`;
}

type DrawnLineProps = { line: Line; color: string };

/** One of the child's Lines. For use inside an Svg. */
export const DrawnLine = memo(function DrawnLine({ line, color }: DrawnLineProps) {
  return <Stroke path={findLinePath(line)} width={lineWidth} color={color} />;
});
