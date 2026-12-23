import { G, Rect } from 'react-native-svg';

import { gardenMazeColors } from '../gardenMazeColors';
import { findPlace } from '../logic/findPlace';
import type { Wall } from '../logic/maze.types';

/** Share of a Square, from the mockup. */
const wallThickness = 0.11;

type WallsProps = {
  walls: readonly Wall[];
  mazeSize: number;
  squareWidth: number;
};

/**
 * Hedges between Squares. The frame of the Maze is the hedge around the outside.
 * Shapes only: place it inside an Svg.
 */
export function Walls({ walls, mazeSize, squareWidth }: WallsProps) {
  const thickness = wallThickness * squareWidth;

  return (
    <G>
      {walls.map(([lower, higher]) => {
        // The Wall is on the top or left side of the higher Square.
        const { row, column } = findPlace(mazeSize, higher);
        const isFlat = higher - lower === mazeSize;
        return (
          <Rect
            key={`${lower}-${higher}`}
            x={column * squareWidth - thickness / 2}
            y={row * squareWidth - thickness / 2}
            width={(isFlat ? squareWidth : 0) + thickness}
            height={(isFlat ? 0 : squareWidth) + thickness}
            rx={thickness / 2}
            fill={gardenMazeColors.hedge}
          />
        );
      })}
    </G>
  );
}
