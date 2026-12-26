import { G, Rect } from 'react-native-svg';

import { gardenMazeColors } from '../gardenMazeColors';
import { findPlace } from '../logic/findPlace';
import type { MazeSize, Wall } from '../logic/maze.types';
import { findShortSide, type SquareSize } from './useGardenMazeLayout';

/** Share of a Square, from the mockup. */
const wallThickness = 0.11;

type WallsProps = {
  walls: readonly Wall[];
  mazeSize: MazeSize;
  squareSize: SquareSize;
};

/**
 * Hedges between Squares. The frame of the Maze is the hedge around the outside.
 * Shapes only: place it inside an Svg.
 */
export function Walls({ walls, mazeSize, squareSize }: WallsProps) {
  const thickness = wallThickness * findShortSide(squareSize);

  return (
    <G>
      {walls.map(([lower, higher]) => {
        // The Wall is on the top or left side of the higher Square.
        const { row, column } = findPlace(mazeSize, higher);
        const isFlat = higher - lower === mazeSize.columns;
        return (
          <Rect
            key={`${lower}-${higher}`}
            x={column * squareSize.width - thickness / 2}
            y={row * squareSize.height - thickness / 2}
            width={(isFlat ? squareSize.width : 0) + thickness}
            height={(isFlat ? 0 : squareSize.height) + thickness}
            rx={thickness / 2}
            fill={gardenMazeColors.hedge}
          />
        );
      })}
    </G>
  );
}
