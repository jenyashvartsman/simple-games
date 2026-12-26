import { useEffect, useEffectEvent, useReducer } from 'react';

import type { Result } from '../../game.types';
import { growMaze } from '../logic/growMaze';
import { isCheeseFound } from '../logic/isCheeseFound';
import type { Direction, MazeSize } from '../logic/maze.types';
import { findMouse, gardenMazeReducer, startSession } from './gardenMazeReducer';

/** Only says that the level is finished: Garden Maze measures nothing. */
const finishedResult: Result = 1;

/**
 * One Play Session of Garden Maze, starting with a new Maze. A change of size counts from the next
 * Maze on, so turning the window does not end the one that is being played.
 */
export function useGardenMazeSession(mazeSize: MazeSize, onFinish: (result: Result) => void) {
  const [session, dispatch] = useReducer(gardenMazeReducer, mazeSize, (size) =>
    startSession(growMaze(size)),
  );
  const { maze, trail } = session;
  const isFound = isCheeseFound(maze, findMouse(session));

  const finish = useEffectEvent(() => onFinish(finishedResult));
  // Runs once per finished Maze: the Mouse is back at the start in between.
  useEffect(() => {
    if (isFound) finish();
  }, [isFound]);

  const step = (direction: Direction) => dispatch({ type: 'step', direction });
  const startOver = () => dispatch({ type: 'startOver' });
  const playAgain = () => dispatch({ type: 'playAgain', newMaze: growMaze(mazeSize) });

  return { maze, trail, isFound, step, startOver, playAgain };
}
