import { findNeighbors } from './findNeighbors';
import { findWaysOut } from './findWaysOut';
import { isCheeseFound } from './isCheeseFound';
import type { Direction, Maze, Passage, Square, Wall } from './maze.types';

export type VisibleMaze = {
  passages: readonly Passage[];
  /** Ways out that were passed by: they fade into the dark. */
  untriedWays: readonly { from: Square; direction: Direction }[];
  walls: readonly Wall[];
};

/**
 * What the child can see: the visited Squares, the Walls around them and the ways out of them.
 * Once the Cheese is found, the whole Maze.
 */
export function findVisibleMaze(
  maze: Maze,
  visited: ReadonlySet<Square>,
  mouseSquare: Square,
): VisibleMaze {
  if (isCheeseFound(maze, mouseSquare)) {
    const { columns, rows } = maze.size;
    const everySquare = Array.from({ length: columns * rows }, (_, square) => square);
    return { passages: maze.passages, untriedWays: [], walls: findWallsAround(maze, everySquare) };
  }

  return {
    passages: maze.passages.filter(
      ([lower, higher]) =>
        lower === mouseSquare ||
        higher === mouseSquare ||
        (visited.has(lower) && visited.has(higher)),
    ),
    untriedWays: [...visited]
      .filter((square) => square !== mouseSquare)
      .flatMap((from) =>
        findWaysOut(maze, from)
          .filter((way) => !visited.has(way.square))
          .map(({ direction }) => ({ from, direction })),
      ),
    walls: findWallsAround(maze, [...visited]),
  };
}

/** Each Wall once, even when both of its Squares are in the list. */
function findWallsAround(maze: Maze, squares: readonly Square[]): Wall[] {
  const walls = new Map<string, Wall>();
  for (const square of squares) {
    const waysOut = new Set(findWaysOut(maze, square).map((way) => way.square));
    for (const { square: neighbor } of findNeighbors(maze.size, square)) {
      if (waysOut.has(neighbor)) continue;
      const wall: Wall = [Math.min(square, neighbor), Math.max(square, neighbor)];
      walls.set(wall.join('-'), wall);
    }
  }
  return [...walls.values()];
}
