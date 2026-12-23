import { countStars } from '../logic/countStars';
import type { Line, Point, Stars } from '../logic/drawing.types';
import { extendLine } from '../logic/extendLine';
import { startLine } from '../logic/startLine';
import type { Picture } from '../pictures/picture.types';

export type FinishThePictureSession = {
  /** Every Picture of the Play Session, in order. */
  pictures: readonly Picture[];
  /** The Picture the child is working on, counted from 0. */
  pictureIndex: number;
  /** What the child has drawn on the current Picture. */
  lines: readonly Line[];
  /** True while the last Line is still being drawn. */
  isDrawing: boolean;
  /** Stars for the current Picture, once it is finished. */
  stars: Stars | null;
  /** The most Stars each finished Picture has had. */
  bestStars: readonly Stars[];
};

export type FinishThePictureAction =
  | { type: 'startLine'; point: Point }
  | { type: 'extendLine'; point: Point }
  | { type: 'endLine' }
  | { type: 'undoLine' }
  | { type: 'finishPicture' }
  | { type: 'drawAgain' }
  | { type: 'nextPicture' }
  | { type: 'playAgain'; newPictures: readonly Picture[] };

const emptyHalf = { lines: [], isDrawing: false, stars: null } as const;

export function startSession(pictures: readonly Picture[]): FinishThePictureSession {
  return { pictures, pictureIndex: 0, bestStars: [], ...emptyHalf };
}

export function isLastPicture({ pictures, pictureIndex }: FinishThePictureSession): boolean {
  return pictureIndex === pictures.length - 1;
}

export function finishThePictureReducer(
  session: FinishThePictureSession,
  action: FinishThePictureAction,
): FinishThePictureSession {
  const { pictures, pictureIndex, lines, isDrawing, stars, bestStars } = session;

  switch (action.type) {
    case 'startLine': {
      const line = stars === null && startLine(action.point);
      return line ? { ...session, lines: [...lines, line], isDrawing: true } : session;
    }
    case 'extendLine': {
      if (!isDrawing) return session;
      const line = lines[lines.length - 1];
      const longerLine = extendLine(line, action.point);
      return longerLine === line
        ? session
        : { ...session, lines: [...lines.slice(0, -1), longerLine] };
    }
    case 'endLine':
      return isDrawing ? { ...session, isDrawing: false } : session;
    case 'undoLine':
      if (stars !== null) return session;
      return { ...session, lines: lines.slice(0, -1), isDrawing: false };
    case 'finishPicture': {
      if (stars !== null || lines.length === 0) return session;
      const outlines = pictures[pictureIndex].shapes.map(({ outline }) => outline);
      const newStars = countStars(outlines, lines);
      const earlierStars = bestStars[pictureIndex] ?? newStars;
      const best = newStars > earlierStars ? newStars : earlierStars;
      return {
        ...session,
        isDrawing: false,
        stars: newStars,
        bestStars: [...bestStars.slice(0, pictureIndex), best],
      };
    }
    case 'drawAgain':
      return { ...session, ...emptyHalf };
    case 'nextPicture':
      // A quick second tap must not skip a Picture.
      if (stars === null || isLastPicture(session)) return session;
      return { ...session, ...emptyHalf, pictureIndex: pictureIndex + 1 };
    case 'playAgain':
      return startSession(action.newPictures);
  }
}
