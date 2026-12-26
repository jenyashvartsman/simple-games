import { dropNumber } from '../logic/dropNumber';
import { dropSign } from '../logic/dropSign';
import { giveHint } from '../logic/giveHint';
import { isPuzzleSolved } from '../logic/isPuzzleSolved';
import { placeNumber } from '../logic/placeNumber';
import { placeSign } from '../logic/placeSign';
import type { DraggedPiece, Puzzle, Sign } from '../logic/puzzle.types';
import { takeBackNumber, takeBackSign } from '../logic/takeBack';

export type MakeTheNumberSession = {
  /** Every Puzzle of the Play Session, in order. */
  puzzles: readonly Puzzle[];
  /** The Puzzle the child is working on, counted from 0. */
  puzzleIndex: number;
};

export type MakeTheNumberAction =
  | { type: 'placeNumber'; number: number }
  | { type: 'placeSign'; sign: Sign }
  | { type: 'takeBackNumber'; numberIndex: number }
  | { type: 'takeBackSign'; signIndex: number }
  | { type: 'dropPiece'; piece: DraggedPiece; toIndex: number | null }
  | { type: 'giveHint' }
  | { type: 'nextPuzzle' }
  | { type: 'playAgain'; newPuzzles: readonly Puzzle[] };

export function startSession(puzzles: readonly Puzzle[]): MakeTheNumberSession {
  return { puzzles, puzzleIndex: 0 };
}

export function findCurrentPuzzle({ puzzles, puzzleIndex }: MakeTheNumberSession): Puzzle {
  return puzzles[puzzleIndex];
}

export function isLastPuzzle({ puzzles, puzzleIndex }: MakeTheNumberSession): boolean {
  return puzzleIndex === puzzles.length - 1;
}

export function makeTheNumberReducer(
  session: MakeTheNumberSession,
  action: MakeTheNumberAction,
): MakeTheNumberSession {
  const puzzle = findCurrentPuzzle(session);

  switch (action.type) {
    case 'placeNumber':
      return changeCurrentPuzzle(session, placeNumber(puzzle, action.number));
    case 'placeSign':
      return changeCurrentPuzzle(session, placeSign(puzzle, action.sign));
    case 'takeBackNumber':
      return changeCurrentPuzzle(session, takeBackNumber(puzzle, action.numberIndex));
    case 'takeBackSign':
      return changeCurrentPuzzle(session, takeBackSign(puzzle, action.signIndex));
    case 'dropPiece': {
      const { piece, toIndex } = action;
      return changeCurrentPuzzle(
        session,
        piece.type === 'number'
          ? dropNumber(puzzle, piece.number, toIndex)
          : dropSign(puzzle, piece.sign, piece.fromIndex, toIndex),
      );
    }
    case 'giveHint':
      return changeCurrentPuzzle(session, giveHint(puzzle));
    case 'nextPuzzle':
      // A quick second tap must not skip a Puzzle.
      if (!isPuzzleSolved(puzzle) || isLastPuzzle(session)) return session;
      return { ...session, puzzleIndex: session.puzzleIndex + 1 };
    case 'playAgain':
      return startSession(action.newPuzzles);
  }
}

function changeCurrentPuzzle(
  session: MakeTheNumberSession,
  changedPuzzle: Puzzle,
): MakeTheNumberSession {
  if (changedPuzzle === findCurrentPuzzle(session)) return session;
  return {
    ...session,
    puzzles: session.puzzles.map((puzzle, index) =>
      index === session.puzzleIndex ? changedPuzzle : puzzle,
    ),
  };
}
