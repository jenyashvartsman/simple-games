import type { Line, Point, Stars } from './drawing.types';
import { findOutlinePoints, pointSpacing } from './findOutlinePoints';

/** Closer than this, a drawn point matches the outline. */
const matchDistance = 20;

/** Points along a Line, also where a quick finger left wide gaps. */
function findLinePoints(line: Line): Point[] {
  return line.flatMap((point, index) => {
    const from = line[index - 1] ?? point;
    const right = point.x - from.x;
    const down = point.y - from.y;
    const steps = Math.max(1, Math.ceil(Math.hypot(right, down) / pointSpacing));
    return Array.from({ length: steps }, (_, step) => ({
      x: from.x + (right * (step + 1)) / steps,
      y: from.y + (down * (step + 1)) / steps,
    }));
  });
}

/** Share of the points that are close to at least one of the others. */
function findMatchingShare(points: readonly Point[], others: readonly Point[]): number {
  const matching = points.filter((point) =>
    others.some((other) => Math.hypot(point.x - other.x, point.y - other.y) < matchDistance),
  );
  return matching.length / points.length;
}

/** Compares the child's Lines with the outlines of a Picture's left half. */
export function countStars(outlines: readonly string[], lines: readonly Line[]): Stars {
  const outlinePoints = outlines.flatMap(findOutlinePoints);
  const linePoints = lines.flatMap(findLinePoints);
  if (linePoints.length === 0) return 1;

  const drawnShare = findMatchingShare(outlinePoints, linePoints);
  const tidyShare = findMatchingShare(linePoints, outlinePoints);
  if (drawnShare >= 0.8 && tidyShare >= 0.6) return 3;
  return drawnShare >= 0.5 ? 2 : 1;
}
