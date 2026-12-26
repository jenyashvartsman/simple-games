import { useCallback, useEffect, useEffectEvent, useReducer } from 'react';

import type { Result } from '../../game.types';
import { isBoardSolved } from '../logic/isBoardSolved';
import { shuffleBoard } from '../logic/shuffleBoard';
import { blockSwapReducer, startSession } from './blockSwapReducer';

/** One Play Session of Block Swap, starting with a new shuffle. */
export function useBlockSwapSession(boardSize: number, onFinish: (result: Result) => void) {
  const [session, dispatch] = useReducer(blockSwapReducer, boardSize, (size) =>
    startSession(shuffleBoard(size)),
  );
  const { board, pickedPosition, moves } = session;
  const isSolved = isBoardSolved(board);

  const finish = useEffectEvent(() => onFinish(moves));
  // Runs once per solved board: a new shuffle is never solved, so this turns false in between.
  useEffect(() => {
    if (isSolved) finish();
  }, [isSolved]);

  const tapBlock = useCallback((position: number) => dispatch({ type: 'tapBlock', position }), []);
  const putDownBlock = () => dispatch({ type: 'putDownBlock' });
  const dragBlock = (from: number, to: number) => dispatch({ type: 'dragBlock', from, to });
  const startOver = () => dispatch({ type: 'startOver' });
  const playAgain = () => dispatch({ type: 'playAgain', shuffledBoard: shuffleBoard(boardSize) });

  return {
    board,
    pickedPosition,
    moves,
    isSolved,
    tapBlock,
    putDownBlock,
    dragBlock,
    startOver,
    playAgain,
  };
}
