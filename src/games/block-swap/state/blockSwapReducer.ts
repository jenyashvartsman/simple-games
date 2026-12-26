import { areTouching } from '../logic/areTouching';
import type { Board } from '../logic/board.types';
import { isBoardSolved } from '../logic/isBoardSolved';
import { swapBlocks } from '../logic/swapBlocks';

export type BlockSwapSession = {
  /** The arrangement that Start over returns to. */
  startingBoard: Board;
  board: Board;
  /** Where the picked up Block is, or null when none is. */
  pickedPosition: number | null;
  moves: number;
};

export type BlockSwapAction =
  | { type: 'tapBlock'; position: number }
  | { type: 'putDownBlock' }
  | { type: 'dragBlock'; from: number; to: number }
  | { type: 'startOver' }
  | { type: 'playAgain'; shuffledBoard: Board };

export function startSession(startingBoard: Board): BlockSwapSession {
  return { startingBoard, board: startingBoard, pickedPosition: null, moves: 0 };
}

export function blockSwapReducer(
  session: BlockSwapSession,
  action: BlockSwapAction,
): BlockSwapSession {
  switch (action.type) {
    case 'tapBlock':
      return tapBlock(session, action.position);
    case 'putDownBlock':
      return { ...session, pickedPosition: null };
    case 'dragBlock':
      return swapTouching(session, action.from, action.to);
    case 'startOver':
      return startSession(session.startingBoard);
    case 'playAgain':
      return startSession(action.shuffledBoard);
  }
}

function tapBlock(session: BlockSwapSession, position: number): BlockSwapSession {
  const { board, pickedPosition } = session;
  // A quick extra tap must not change a finished board.
  if (isBoardSolved(board)) return session;

  if (pickedPosition === position) return { ...session, pickedPosition: null };
  if (pickedPosition === null || !areTouching(board, pickedPosition, position)) {
    return { ...session, pickedPosition: position };
  }
  return swapTouching(session, pickedPosition, position);
}

/** One Swap, which is one Move. Does nothing if the Blocks do not touch or the Board is solved. */
function swapTouching(session: BlockSwapSession, from: number, to: number): BlockSwapSession {
  const { board, moves } = session;
  if (isBoardSolved(board) || !areTouching(board, from, to)) return session;
  return { ...session, board: swapBlocks(board, from, to), pickedPosition: null, moves: moves + 1 };
}
