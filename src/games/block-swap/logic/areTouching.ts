import type { Board } from './board.types';

/** Whether two positions are next to each other in the same row or the same column. */
export function areTouching({ size }: Board, positionA: number, positionB: number): boolean {
  const rowsApart = Math.abs(Math.floor(positionA / size) - Math.floor(positionB / size));
  const columnsApart = Math.abs((positionA % size) - (positionB % size));
  return rowsApart + columnsApart === 1;
}
