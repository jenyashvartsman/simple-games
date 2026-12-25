import { Stroke } from '@/shared/art/Stroke';

type JoinedLineProps = {
  /** Dots, or other places on the Sheet, starting with their x and y. */
  points: readonly (readonly [x: number, y: number, ...others: number[]])[];
  width: number;
  color: string;
};

/** Straight lines from point to point. For use inside an Svg. */
export function JoinedLine({ points, width, color }: JoinedLineProps) {
  if (points.length < 2) return null;
  const path = `M${points.map(([x, y]) => `${x} ${y}`).join('L')}`;
  return <Stroke path={path} width={width} color={color} />;
}
