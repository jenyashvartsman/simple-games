import { isAnswerFull } from './isAnswerFull';
import type { Puzzle } from './puzzle.types';
import { workOut } from './workOut';

/** Solved by any Answer that makes the Target, not only the known one. */
export function isPuzzleSolved({ answer, target }: Puzzle): boolean {
  return isAnswerFull(answer) && workOut(answer) === target;
}
