import { useEffect, useEffectEvent, useRef, type ComponentRef } from 'react';
import { Platform, Pressable, StyleSheet, View, type GestureResponderEvent } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { useFocusRing } from '@/shared/components/useFocusRing';

import { gardenMazeColors } from '../gardenMazeColors';
import { gardenMazeText } from '../gardenMazeText';
import { findPlace } from '../logic/findPlace';
import { findTapDirection } from '../logic/findTapDirection';
import { findVisibleMaze } from '../logic/findVisibleMaze';
import { findWaysOut } from '../logic/findWaysOut';
import type { Direction, Maze as MazeState, Neighbor, Square } from '../logic/maze.types';
import { Cheese } from './Cheese';
import { Path } from './Path';
import { StepButton } from './StepButton';
import { useArrowKeys } from './useArrowKeys';
import { findShortSide, type MazeLayout } from './useGardenMazeLayout';
import { WalkingMouse } from './WalkingMouse';
import { Walls } from './Walls';

/** Size of the found Cheese, as a share of its Square. */
const cheeseShare = 0.6;

type MazeProps = {
  maze: MazeState;
  trail: readonly [Square, ...Square[]];
  isFound: boolean;
  layout: MazeLayout;
  onStep: (direction: Direction) => void;
};

/** Where a tap landed inside the pressed area. Browsers use other names than phones. */
function findTapPoint({ nativeEvent }: GestureResponderEvent) {
  if (Platform.OS !== 'web') return { x: nativeEvent.locationX, y: nativeEvent.locationY };
  const { offsetX, offsetY } = nativeEvent as unknown as MouseEvent;
  return { x: offsetX, y: offsetY };
}

export function Maze({ maze, trail, isFound, layout, onStep }: MazeProps) {
  const { size, cheeseSquare } = maze;
  const { framePadding, frameRadius, groundRadius, square: squareSize, pathRadius } = layout;
  const groundWidth = squareSize.width * size.columns;
  const groundHeight = squareSize.height * size.rows;
  const shortSide = findShortSide(squareSize);
  const cheeseSize = cheeseShare * shortSide;

  const mouseSquare = trail[trail.length - 1];
  const cheesePlace = findPlace(size, cheeseSquare);
  const visited = new Set(trail);
  const { passages, untriedWays, walls } = findVisibleMaze(maze, visited, mouseSquare);
  const waysOut = isFound ? [] : findWaysOut(maze, mouseSquare);

  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const mazeGroup = useRef<ComponentRef<typeof View>>(null);
  const stepButtons = useRef(new Map<Direction, ComponentRef<typeof View>>());
  const keyboardStep = useRef<Direction | null>(null);

  const focusAfterStep = useEffectEvent((direction: Direction) => {
    const buttons = stepButtons.current;
    // Straight on if possible, then a new way, then back.
    const nextWay =
      waysOut.find((way) => way.direction === direction) ??
      waysOut.find((way) => !visited.has(way.square)) ??
      waysOut[0];
    const nextButton = nextWay && buttons.get(nextWay.direction);
    (nextButton ?? mazeGroup.current)?.focus();
  });

  // The button just used may be gone after a Step, so keyboard focus moves on with the Mouse.
  useEffect(() => {
    const direction = keyboardStep.current;
    keyboardStep.current = null;
    if (direction && Platform.OS === 'web') focusAfterStep(direction);
  }, [trail]);

  const stepByButton = (direction: Direction, isByKeyboard: boolean) => {
    keyboardStep.current = isByKeyboard ? direction : null;
    onStep(direction);
  };

  useArrowKeys(!isFound, (direction) => {
    // A step button that has the focus may be gone after this Step.
    const isFocusInMaze = [...stepButtons.current.values()].some(
      (button) => (button as unknown as Element) === document.activeElement,
    );
    stepByButton(direction, isFocusInMaze);
  });

  const stepTowardTap = (event: GestureResponderEvent) => {
    const { x, y } = findTapPoint(event);
    const tap = { x: x / squareSize.width, y: y / squareSize.height };
    const direction = findTapDirection(size, mouseSquare, tap);
    if (direction) onStep(direction);
  };

  const stepLabel = ({ direction, square }: Neighbor) => {
    const { step, stepBack } = gardenMazeText.play;
    return visited.has(square) ? stepBack(step[direction]) : step[direction];
  };

  const dot = (square: Square, radius: number, color: string) => {
    const { row, column } = findPlace(size, square);
    return (
      <Circle
        key={square}
        cx={(column + 0.5) * squareSize.width}
        cy={(row + 0.5) * squareSize.height}
        r={radius * shortSide}
        fill={color}
      />
    );
  };

  return (
    <View
      ref={mazeGroup}
      role="group"
      aria-label={gardenMazeText.play.maze}
      tabIndex={-1}
      // Only for the Maze itself: the step buttons inside it have their own ring.
      onFocus={(event) => event.target === event.currentTarget && focusHandlers.onFocus(event)}
      onBlur={focusHandlers.onBlur}
      style={[
        styles.hedge,
        {
          width: groundWidth + framePadding * 2,
          height: groundHeight + framePadding * 2,
          padding: framePadding,
          borderRadius: frameRadius,
        },
        focusRingStyle,
      ]}
    >
      <View style={[styles.ground, { borderRadius: groundRadius }]}>
        <Svg aria-hidden width={groundWidth} height={groundHeight} style={styles.drawing}>
          {Array.from({ length: size.columns * size.rows }, (_, square) =>
            dot(square, 0.05, gardenMazeColors.groundDot),
          )}
          <Path
            passages={passages}
            untriedWays={untriedWays}
            mazeSize={size}
            squareSize={squareSize}
            cornerRadius={pathRadius}
          />
          <Walls walls={walls} mazeSize={size} squareSize={squareSize} />
          {[...visited]
            .filter((square) => square !== mouseSquare)
            .map((square) => dot(square, 0.12, gardenMazeColors.visitedDot))}
        </Svg>
        {/* Catches taps outside the step buttons, so small Squares are easy to hit. */}
        <Pressable
          aria-hidden
          accessible={false}
          tabIndex={-1}
          disabled={isFound}
          onPress={stepTowardTap}
          style={StyleSheet.absoluteFill}
        />
        {waysOut.map((way) => (
          <StepButton
            key={way.direction}
            ref={(button) => {
              if (button) stepButtons.current.set(way.direction, button);
              else stepButtons.current.delete(way.direction);
            }}
            direction={way.direction}
            label={stepLabel(way)}
            {...findPlace(size, way.square)}
            squareSize={squareSize}
            hasArrow={!visited.has(way.square)}
            onStep={stepByButton}
          />
        ))}
        <WalkingMouse trail={trail} mazeSize={size} squareSize={squareSize} />
        {/* A secret until the Mouse is there. In front of the Mouse, so both can be seen. */}
        {isFound && (
          <View
            role="img"
            aria-label={gardenMazeText.play.cheese(cheesePlace.row + 1, cheesePlace.column + 1)}
            style={[
              styles.cheese,
              {
                top: (cheesePlace.row + 1) * squareSize.height - cheeseSize,
                left: (cheesePlace.column + 1) * squareSize.width - cheeseSize,
                width: cheeseSize,
                height: cheeseSize,
              },
            ]}
          >
            <Svg aria-hidden width="100%" height="100%" viewBox="-50 -50 100 100">
              <Cheese />
            </Svg>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hedge: { backgroundColor: gardenMazeColors.hedge },
  ground: { flex: 1, backgroundColor: gardenMazeColors.ground },
  drawing: { position: 'absolute', top: 0, left: 0, pointerEvents: 'none' },
  cheese: { position: 'absolute', pointerEvents: 'none' },
});
