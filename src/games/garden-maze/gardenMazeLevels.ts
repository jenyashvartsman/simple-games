import type { Level } from '../game.types';
import { gardenMazeText } from './gardenMazeText';

export type GardenMazeLevel = Level & {
  /** Squares along each side of the Maze. */
  mazeSize: number;
};

const mazeSizeLevel = (id: string, name: string, mazeSize: number): GardenMazeLevel => ({
  id,
  name,
  detail: gardenMazeText.levels.mazeSize(mazeSize),
  mazeSize,
});

export const gardenMazeLevels: readonly [GardenMazeLevel, ...GardenMazeLevel[]] = [
  mazeSizeLevel('easy', gardenMazeText.levels.easy, 5),
  mazeSizeLevel('medium', gardenMazeText.levels.medium, 7),
  mazeSizeLevel('hard', gardenMazeText.levels.hard, 10),
];

/** The app shell passes plain Levels around, so this looks up the size of their Maze. */
export function findMazeSize(level: Level): number {
  const { mazeSize } = gardenMazeLevels.find(({ id }) => id === level.id) ?? gardenMazeLevels[0];
  return mazeSize;
}
