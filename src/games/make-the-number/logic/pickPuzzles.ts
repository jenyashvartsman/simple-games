import { makePuzzle } from './makePuzzle';
import type { Puzzle, PuzzleRules } from './puzzle.types';

const puzzlesPerSession = 5;

/** Makes the Puzzles of one Play Session. Their Targets are all different. */
export function pickPuzzles(rules: PuzzleRules): Puzzle[] {
  const puzzles: Puzzle[] = [];
  while (puzzles.length < puzzlesPerSession) {
    const puzzle = makePuzzle(rules);
    if (puzzles.every(({ target }) => target !== puzzle.target)) puzzles.push(puzzle);
  }
  return puzzles;
}
