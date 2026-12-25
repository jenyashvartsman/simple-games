/** The Fewest Moves a whole Tower can be moved in. */
export function countFewestMoves(ringCount: number): number {
  return 2 ** ringCount - 1;
}
