import { useEffect, useEffectEvent, useRef, type ComponentRef, type Ref } from 'react';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';

import { GameCanvas } from '@/shared/canvas/GameCanvas';
import type { GameCanvasHandle } from '@/shared/canvas/gameCanvas.types';
import { useFrames } from '@/shared/canvas/useFrames';
import { Body } from '@/shared/components/AppText';
import { evenLines } from '@/shared/components/evenLines';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { useGameMotion } from '@/shared/motion/useGameMotion';
import { useSlideKeys } from '@/shared/steering/useSlideKeys';
import { useSteering } from '@/shared/steering/useSteering';
import { colors } from '@/shared/theme/theme';

import { brickBreakerColors } from '../brickBreakerColors';
import { brickBreakerText } from '../brickBreakerText';
import type { BrickBreakerPlaySession } from '../state/useBrickBreakerSession';
import { isAnyBrickChanging, paintBricks, paintPaddleAndBall } from './paintBoard';
import type { BrickBreakerLayout } from './useBrickBreakerLayout';

/** How long the Paddle takes from one side to the other with an arrow key, in seconds. */
const slideTime = 1.1;

type BoardProps = {
  ref?: Ref<ComponentRef<typeof View>>;
  session: BrickBreakerPlaySession;
  size: BrickBreakerLayout['board'];
  messageSize: BrickBreakerLayout['message'];
  /** Shown while the Ball waits. */
  message: string;
  /** Tells whether the child plays by keyboard, each time the Paddle or the Ball is moved. */
  onPlay: (isByKeyboard: boolean) => void;
};

/** The Bricks, the Paddle and the Ball, painted on a canvas, and how the child plays with them. */
export function Board({ ref, session, size, messageSize, message, onPlay }: BoardProps) {
  const { stage, getBoard, launchBall } = session;
  const { units, scale, width, height } = size;
  const breakTime = useGameMotion().brickBreak / 1000;
  const { focusRingStyle, focusHandlers } = useFocusRing(true);

  // Bricks change now and then, but the Ball on every frame, so they are painted apart.
  const brickCanvas = useRef<GameCanvasHandle>(null);
  const ballCanvas = useRef<GameCanvasHandle>(null);

  const slideDirection = useSlideKeys({ onPress: () => onPlay(true), onStart: launchBall });
  const isBallWaiting = stage === 'waiting';

  const steerTo = (x: number) => {
    onPlay(false);
    session.slidePaddleTo(x);
    // While the Ball flies, the next frame shows it.
    if (isBallWaiting) ballCanvas.current?.repaint();
  };
  const steering = useSteering({
    isWaiting: isBallWaiting,
    onFollowMouse: (x) => steerTo(x / scale),
    onDrag: (distance) => steerTo(getBoard().paddleX + distance / scale),
    onStart: launchBall,
  });

  useFrames(!isBallWaiting || slideDirection !== 0, (seconds) => {
    if (slideDirection !== 0) {
      session.slidePaddleTo(getBoard().paddleX + (slideDirection * seconds * units) / slideTime);
    }
    const wasChanging = isAnyBrickChanging(getBoard(), breakTime);
    session.playFrame(seconds);
    ballCanvas.current?.repaint();
    if (wasChanging || isAnyBrickChanging(getBoard(), breakTime)) brickCanvas.current?.repaint();
  });

  const fitBoard = useEffectEvent(() => {
    session.fitBoard(units);
    brickCanvas.current?.repaint();
    ballCanvas.current?.repaint();
  });
  useEffect(() => fitBoard(), [units]);

  const { board, boardKeys } = brickBreakerText.play;
  return (
    <View
      ref={ref}
      accessible
      role="application"
      aria-label={Platform.OS === 'web' ? `${board} ${boardKeys}` : board}
      tabIndex={0}
      {...focusHandlers}
      {...steering}
      style={[styles.board, { width, height }, Platform.OS === 'web' && webStyle, focusRingStyle]}
    >
      <View style={styles.painting}>
        <GameCanvas
          ref={brickCanvas}
          width={width}
          height={height}
          onPaint={(brush) => paintBricks(brush, { board: getBoard(), scale, breakTime })}
        />
        <GameCanvas
          ref={ballCanvas}
          width={width}
          height={height}
          onPaint={(brush) => paintPaddleAndBall(brush, { board: getBoard(), scale, breakTime })}
        />
      </View>
      {isBallWaiting && (
        <View style={[styles.message, { top: messageSize.top }]}>
          <Body weight="heavy" style={[styles.messageText, evenLines, messageSize]}>
            {message}
          </Body>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { borderRadius: 26, backgroundColor: brickBreakerColors.board },
  // A Ball that drops goes behind the edge of the Board.
  painting: {
    ...StyleSheet.absoluteFill,
    borderRadius: 26,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  message: { position: 'absolute', left: 16, right: 16, pointerEvents: 'none' },
  messageText: { textAlign: 'center', color: colors.textOnDark },
});

// Browsers would otherwise scroll or select text while the child steers.
const webStyle = {
  cursor: 'ew-resize',
  touchAction: 'none',
  userSelect: 'none',
} as unknown as ViewStyle;
