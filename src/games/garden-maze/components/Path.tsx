import { Defs, G, LinearGradient, Rect, Stop } from 'react-native-svg';

import { gardenMazeColors } from '../gardenMazeColors';
import { findPlace } from '../logic/findPlace';
import type { VisibleMaze } from '../logic/findVisibleMaze';
import type { Direction, MazeSize, Passage, Square } from '../logic/maze.types';
import type { SquareSize } from './useGardenMazeLayout';

/** Shares of a Square, from the mockup. */
const pathGap = 0.08;
const untriedWayLength = 0.86;

/** Where each fade ends, as shares of the shape it fills. */
const fades: Record<Direction, { x1: number; y1: number; x2: number; y2: number }> = {
  up: { x1: 0, y1: 1, x2: 0, y2: 0 },
  left: { x1: 1, y1: 0, x2: 0, y2: 0 },
  right: { x1: 0, y1: 0, x2: 1, y2: 0 },
  down: { x1: 0, y1: 0, x2: 0, y2: 1 },
};
const directions = Object.keys(fades) as Direction[];
const fadeId = (direction: Direction) => `garden-maze-fade-${direction}`;

type PathProps = Pick<VisibleMaze, 'passages' | 'untriedWays'> & {
  mazeSize: MazeSize;
  squareSize: SquareSize;
  cornerRadius: number;
};

/** The sandy path the child can see. Shapes only: place it inside an Svg. */
export function Path({ passages, untriedWays, mazeSize, squareSize, cornerRadius }: PathProps) {
  /** Covers both Squares of a Passage. */
  const passageShape = ([lower, higher]: Passage) => {
    const start = findPlace(mazeSize, lower);
    const end = findPlace(mazeSize, higher);
    return {
      x: (start.column + pathGap) * squareSize.width,
      y: (start.row + pathGap) * squareSize.height,
      width: (end.column - start.column + 1 - pathGap * 2) * squareSize.width,
      height: (end.row - start.row + 1 - pathGap * 2) * squareSize.height,
    };
  };

  /** Starts in the middle of the Square and ends inside the next one. */
  const untriedWayShape = (from: Square, direction: Direction) => {
    const { row, column } = findPlace(mazeSize, from);
    const isSideways = direction === 'left' || direction === 'right';
    const across = 1 - pathGap * 2;
    const middle = (place: number, isBackward: boolean) =>
      place + 0.5 - (isBackward ? untriedWayLength : 0);
    return {
      x: (isSideways ? middle(column, direction === 'left') : column + pathGap) * squareSize.width,
      y: (isSideways ? row + pathGap : middle(row, direction === 'up')) * squareSize.height,
      width: (isSideways ? untriedWayLength : across) * squareSize.width,
      height: (isSideways ? across : untriedWayLength) * squareSize.height,
    };
  };

  return (
    <G>
      <Defs>
        {directions.map((direction) => (
          <LinearGradient key={direction} id={fadeId(direction)} {...fades[direction]}>
            <Stop offset={0.55} stopColor={gardenMazeColors.path} stopOpacity={1} />
            <Stop offset={1} stopColor={gardenMazeColors.path} stopOpacity={0} />
          </LinearGradient>
        ))}
      </Defs>
      {untriedWays.map(({ from, direction }) => (
        <Rect
          key={`${from}-${direction}`}
          {...untriedWayShape(from, direction)}
          fill={`url(#${fadeId(direction)})`}
        />
      ))}
      {passages.map((passage) => (
        <Rect
          key={passage.join('-')}
          {...passageShape(passage)}
          rx={cornerRadius}
          fill={gardenMazeColors.path}
        />
      ))}
    </G>
  );
}
