import { useEffect, useEffectEvent, useRef, type ComponentRef, type Ref } from 'react';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { GameCanvas } from '@/shared/canvas/GameCanvas';
import type { GameCanvasHandle } from '@/shared/canvas/gameCanvas.types';
import { useFrames } from '@/shared/canvas/useFrames';
import { Body } from '@/shared/components/AppText';
import { evenLines } from '@/shared/components/evenLines';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { useSlideKeys } from '@/shared/steering/useSlideKeys';
import { useSteering } from '@/shared/steering/useSteering';
import { colors } from '@/shared/theme/theme';

import { spaceFighterColors } from '../spaceFighterColors';
import { spaceFighterText } from '../spaceFighterText';
import type { SpaceFighterPlaySession } from '../state/useSpaceFighterSession';
import { paintSky } from './paintSky';
import type { SpaceFighterLayout } from './useSpaceFighterLayout';

/** How long the Ship takes from one side to the other with an arrow key, in seconds. */
const slideTime = 1.1;

type SkyProps = {
  ref?: Ref<ComponentRef<typeof View>>;
  session: SpaceFighterPlaySession;
  size: SpaceFighterLayout['sky'];
  messageSize: SpaceFighterLayout['message'];
  /** Shown until the Wave starts. */
  message: string;
  /** Tells whether the child plays by keyboard, each time the Ship is moved or the Wave started. */
  onPlay: (isByKeyboard: boolean) => void;
};

/** The Aliens and the Ship, painted on a canvas, and how the child plays with them. */
export function Sky({ ref, session, size, messageSize, message, onPlay }: SkyProps) {
  const { stage, getSky, startWave } = session;
  const { units, scale, width, height } = size;
  const isCalm = useReducedMotion();
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const canvas = useRef<GameCanvasHandle>(null);

  const slideDirection = useSlideKeys({ onPress: () => onPlay(true), onStart: startWave });
  const isWaiting = stage === 'waiting';

  const steerTo = (x: number) => {
    onPlay(false);
    session.steerShipTo(x);
    // After the start, the next frame shows it.
    if (isWaiting) canvas.current?.repaint();
  };
  const steering = useSteering({
    isWaiting,
    onFollowMouse: (x) => steerTo(x / scale),
    onDrag: (distance) => steerTo(getSky().shipTargetX + distance / scale),
    onStart: startWave,
  });

  useFrames(!isWaiting || slideDirection !== 0, (seconds) => {
    if (slideDirection !== 0) {
      session.steerShipTo(getSky().shipTargetX + (slideDirection * seconds * units) / slideTime);
    }
    session.playFrame(seconds);
    canvas.current?.repaint();
  });

  const fitSky = useEffectEvent(() => {
    session.fitSky(units);
    canvas.current?.repaint();
  });
  useEffect(() => fitSky(), [units]);

  const { sky, skyKeys } = spaceFighterText.play;
  return (
    <View
      ref={ref}
      accessible
      role="application"
      aria-label={Platform.OS === 'web' ? `${sky} ${skyKeys}` : sky}
      tabIndex={0}
      {...focusHandlers}
      {...steering}
      style={[styles.sky, { width, height }, Platform.OS === 'web' && webStyle, focusRingStyle]}
    >
      <View style={styles.painting}>
        <GameCanvas
          ref={canvas}
          width={width}
          height={height}
          onPaint={(brush) => paintSky(brush, { sky: getSky(), scale, isCalm })}
        />
      </View>
      {isWaiting && (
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
  sky: { borderRadius: 26, backgroundColor: spaceFighterColors.sky },
  // Whatever flies out goes behind the edge of the Sky.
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
