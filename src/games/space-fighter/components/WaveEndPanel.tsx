import { useEffect, type ComponentProps, type ComponentRef, type Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg from 'react-native-svg';

import { GameCanvas } from '@/shared/canvas/GameCanvas';
import { Body, Heading } from '@/shared/components/AppText';
import { evenLines } from '@/shared/components/evenLines';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { EndButtons } from '@/shared/game-layout/EndButtons';
import { useGameMotion } from '@/shared/motion/useGameMotion';
import { colors } from '@/shared/theme/theme';

import { shipArt } from '../art/shipArt';
import { spaceFighterColors } from '../spaceFighterColors';
import { ArtShapes } from './ArtShapes';
import { paintBackground } from './paintSky';
import type { SpaceFighterLayout } from './useSpaceFighterLayout';

type WaveEndPanelProps = {
  /** The result, which gets the keyboard focus. */
  ref?: Ref<ComponentRef<typeof View>>;
  layout: SpaceFighterLayout;
  title: string;
  /** Such as "Nothing bumped your ship!". */
  text: string;
  /** The Ship leans to one side. */
  isWornOut: boolean;
  buttons: Omit<ComponentProps<typeof EndButtons>, 'layout' | 'isInRow'>;
};

/** What takes the place of the Sky at the end of a Wave: how it went, and the buttons. */
export function WaveEndPanel({ ref, layout, title, text, isWornOut, buttons }: WaveEndPanelProps) {
  const { space, waveEnd } = layout;
  const { isInRow, padding, gap, shipHeight, titleSize, titleLine, textSize, textLine } = waveEnd;
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const { reveal } = useGameMotion();
  const shown = useSharedValue(reveal === 0 ? 1 : 0);

  useEffect(() => {
    shown.set(withTiming(1, { duration: reveal }));
  }, [reveal, shown]);
  const popStyle = useAnimatedStyle(() => ({
    opacity: shown.get(),
    transform: [{ scale: 0.7 + 0.3 * shown.get() }],
  }));

  return (
    <View style={[styles.panel, space, { padding }]}>
      <View style={styles.background}>
        <GameCanvas
          {...space}
          onPaint={(brush) => paintBackground(brush, { ...space, drift: 0 })}
        />
      </View>
      <Animated.View style={[styles.content, { gap }, popStyle]}>
        <View
          aria-hidden
          style={[
            { width: (shipHeight * shipArt.width) / shipArt.height, height: shipHeight },
            isWornOut && styles.wornOut,
          ]}
        >
          <Svg width="100%" height="100%" viewBox={`0 0 ${shipArt.width} ${shipArt.height}`}>
            <ArtShapes art={shipArt} />
          </Svg>
        </View>
        <View ref={ref} tabIndex={-1} {...focusHandlers} style={[styles.result, focusRingStyle]}>
          <Heading style={[styles.title, { fontSize: titleSize, lineHeight: titleLine }]}>
            {title}
          </Heading>
          <Body
            weight="bold"
            style={[styles.text, evenLines, { fontSize: textSize, lineHeight: textLine }]}
          >
            {text}
          </Body>
        </View>
        <View style={!isInRow && styles.buttons}>
          <EndButtons layout={layout.layout} {...buttons} isInRow={isInRow} />
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    justifyContent: 'center',
    borderRadius: 26,
    backgroundColor: spaceFighterColors.sky,
  },
  background: { ...StyleSheet.absoluteFill, borderRadius: 26, overflow: 'hidden' },
  wornOut: { opacity: 0.6, transform: [{ rotate: '24deg' }, { scale: 0.85 }] },
  content: { alignItems: 'center' },
  result: { borderRadius: 12 },
  title: { textAlign: 'center', color: colors.primary },
  text: { textAlign: 'center', color: colors.textOnDark },
  buttons: { width: '100%', maxWidth: 340 },
});
