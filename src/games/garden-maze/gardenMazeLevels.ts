import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { Level } from '../game.types';
import { gardenMazeText } from './gardenMazeText';
import type { MazeSize } from './logic/maze.types';

type MazeSizes = Readonly<Record<WindowShape, MazeSize>>;

export type GardenMazeLevel = Level & {
  /** Tall windows have more rows and wide ones more columns, so that the Maze fills the screen. */
  mazeSizes: MazeSizes;
};

const describeSize = ({ columns, rows }: MazeSize) => gardenMazeText.levels.mazeSize(columns, rows);

const mazeSizeLevel = (id: string, name: string, mazeSizes: MazeSizes): GardenMazeLevel => ({
  id,
  name,
  detail: { tall: describeSize(mazeSizes.tall), wide: describeSize(mazeSizes.wide) },
  mazeSizes,
});

export const gardenMazeLevels: readonly [GardenMazeLevel, ...GardenMazeLevel[]] = [
  mazeSizeLevel('easy', gardenMazeText.levels.easy, {
    tall: { columns: 5, rows: 6 },
    wide: { columns: 6, rows: 5 },
  }),
  mazeSizeLevel('medium', gardenMazeText.levels.medium, {
    tall: { columns: 7, rows: 8 },
    wide: { columns: 9, rows: 7 },
  }),
  mazeSizeLevel('hard', gardenMazeText.levels.hard, {
    tall: { columns: 9, rows: 11 },
    wide: { columns: 13, rows: 10 },
  }),
];

/** The app shell passes plain Levels around, so this looks up the size of their Maze. */
export function findMazeSize(level: Level, windowShape: WindowShape): MazeSize {
  const { mazeSizes } = gardenMazeLevels.find(({ id }) => id === level.id) ?? gardenMazeLevels[0];
  return mazeSizes[windowShape];
}
