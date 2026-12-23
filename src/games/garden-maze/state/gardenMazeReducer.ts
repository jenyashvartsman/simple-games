import { isCheeseFound } from '../logic/isCheeseFound';
import type { Direction, Maze, Square } from '../logic/maze.types';
import { takeStep } from '../logic/takeStep';

export type GardenMazeSession = {
  maze: Maze;
  /** Every Square the Mouse has been in, in order. It is now in the last one. */
  trail: readonly [Square, ...Square[]];
};

export type GardenMazeAction =
  | { type: 'step'; direction: Direction }
  | { type: 'startOver' }
  | { type: 'playAgain'; newMaze: Maze };

export function startSession(maze: Maze): GardenMazeSession {
  return { maze, trail: [maze.startSquare] };
}

export function findMouse({ trail }: GardenMazeSession): Square {
  return trail[trail.length - 1];
}

export function gardenMazeReducer(
  session: GardenMazeSession,
  action: GardenMazeAction,
): GardenMazeSession {
  switch (action.type) {
    case 'step':
      return stepMouse(session, action.direction);
    case 'startOver':
      return startSession(session.maze);
    case 'playAgain':
      return startSession(action.newMaze);
  }
}

function stepMouse(session: GardenMazeSession, direction: Direction): GardenMazeSession {
  const { maze, trail } = session;
  const mouseSquare = findMouse(session);
  // A quick extra tap must not lead away from the Cheese.
  if (isCheeseFound(maze, mouseSquare)) return session;

  const nextSquare = takeStep(maze, mouseSquare, direction);
  return nextSquare === mouseSquare ? session : { maze, trail: [...trail, nextSquare] };
}
