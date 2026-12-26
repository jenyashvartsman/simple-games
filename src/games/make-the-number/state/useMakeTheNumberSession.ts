import { useEffect, useEffectEvent, useReducer } from 'react';

import type { Result } from '../../game.types';
import { isAnswerFull } from '../logic/isAnswerFull';
import { isPuzzleSolved } from '../logic/isPuzzleSolved';
import { pickPuzzles } from '../logic/pickPuzzles';
import type { DraggedPiece, PuzzleRules, Sign } from '../logic/puzzle.types';
import {
  findCurrentPuzzle,
  isLastPuzzle,
  makeTheNumberReducer,
  startSession,
} from './makeTheNumberReducer';

/** Only says that the level is finished: Make the Number measures nothing. */
const finishedResult: Result = 1;

/** One Play Session of Make the Number, starting with new Puzzles. */
export function useMakeTheNumberSession(
  puzzleRules: PuzzleRules,
  onFinish: (result: Result) => void,
) {
  const [session, dispatch] = useReducer(makeTheNumberReducer, puzzleRules, (rules) =>
    startSession(pickPuzzles(rules)),
  );
  const puzzle = findCurrentPuzzle(session);
  const isSolved = isPuzzleSolved(puzzle);
  const isFinished = isSolved && isLastPuzzle(session);

  const finish = useEffectEvent(() => onFinish(finishedResult));
  // Runs once per Play Session: Play again starts with an unsolved Puzzle.
  useEffect(() => {
    if (isFinished) finish();
  }, [isFinished]);

  return {
    puzzle,
    /** Counted from 1. */
    puzzleNumber: session.puzzleIndex + 1,
    puzzleCount: session.puzzles.length,
    isSolved,
    /** The Answer when every Place is full but it does not make the Target. */
    wrongAnswer: !isSolved && isAnswerFull(puzzle.answer) ? puzzle.answer : null,
    isFinished,
    placeNumber: (number: number) => dispatch({ type: 'placeNumber', number }),
    placeSign: (sign: Sign) => dispatch({ type: 'placeSign', sign }),
    takeBackNumber: (numberIndex: number) => dispatch({ type: 'takeBackNumber', numberIndex }),
    takeBackSign: (signIndex: number) => dispatch({ type: 'takeBackSign', signIndex }),
    /** Into a Place for a Number or for a Sign, or out of the Answer with null. */
    dropPiece: (piece: DraggedPiece, toIndex: number | null) =>
      dispatch({ type: 'dropPiece', piece, toIndex }),
    giveHint: () => dispatch({ type: 'giveHint' }),
    nextPuzzle: () => dispatch({ type: 'nextPuzzle' }),
    playAgain: () => dispatch({ type: 'playAgain', newPuzzles: pickPuzzles(puzzleRules) }),
  };
}
