import { areTouching } from './areTouching';
import type { Board } from './board.types';

/** How far a Block is dragged, in places on the Board. */
export type DragDistance = { columns: number; rows: number };

/** Past this part of the way, letting go swaps the Blocks. */
const swapDistance = 0.5;

/** Keeps a dragged Block in its row or its column, at most one place away and on the Board. */
export function limitDrag(
  board: Board,
  position: number,
  { columns, rows }: DragDistance,
): DragDistance {
  const isSideways = Math.abs(columns) > Math.abs(rows);
  const distance = isSideways ? columns : rows;
  if (findNeighbor(board, position, isSideways, distance) === null) return { columns: 0, rows: 0 };

  const limited = Math.max(-1, Math.min(1, distance));
  return isSideways ? { columns: limited, rows: 0 } : { columns: 0, rows: limited };
}

/** The position a dragged Block swaps with if the child lets go now, or null. */
export function findDragTarget(
  board: Board,
  position: number,
  dragged: DragDistance,
): number | null {
  const { columns, rows } = limitDrag(board, position, dragged);
  if (Math.max(Math.abs(columns), Math.abs(rows)) <= swapDistance) return null;
  return findNeighbor(board, position, columns !== 0, columns || rows);
}

function findNeighbor(
  board: Board,
  position: number,
  isSideways: boolean,
  distance: number,
): number | null {
  const neighbor = position + Math.sign(distance) * (isSideways ? 1 : board.size);
  const isOnBoard = neighbor >= 0 && neighbor < board.blocks.length;
  return isOnBoard && areTouching(board, position, neighbor) ? neighbor : null;
}
