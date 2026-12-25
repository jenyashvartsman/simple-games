import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg from 'react-native-svg';

import { useGameMotion } from '@/shared/motion/useGameMotion';

import { hanoiTowerColors, ringColors } from '../hanoiTowerColors';
import type { StandPlace } from '../logic/findRingPlace';
import type { Ring as RingNumber } from '../logic/tower.types';
import { RingFace } from './RingFace';

const hintEdge = 5;

type RingProps = {
  ring: RingNumber;
  /** The center of the Ring. */
  place: StandPlace;
  /** In percent of the Stand. */
  size: { width: number; height: number };
  standWidth: number;
  standHeight: number;
  /** Height of the darker bottom edge. */
  edge: number;
  isPickedUp: boolean;
  /** Follows the finger at once, instead of sliding. */
  isDragged: boolean;
  isHinted: boolean;
};

/** One Ring. It slides to its place, also when it is taken back. */
export function Ring({
  ring,
  place: { x, y },
  size,
  standWidth,
  standHeight,
  edge,
  isPickedUp,
  isDragged,
  isHinted,
}: RingProps) {
  const { ringSlide } = useGameMotion();
  const shownX = useSharedValue(x);
  const shownY = useSharedValue(y);

  useEffect(() => {
    const timing = { duration: ringSlide, easing: Easing.inOut(Easing.ease) };
    shownX.set(isDragged ? x : withTiming(x, timing));
    shownY.set(isDragged ? y : withTiming(y, timing));
  }, [x, y, isDragged, ringSlide, shownX, shownY]);

  const width = (size.width / 100) * standWidth;
  const height = (size.height / 100) * standHeight;
  const slideStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: (shownX.get() / 100) * standWidth - width / 2 },
      { translateY: (1 - shownY.get() / 100) * standHeight - height / 2 },
    ],
  }));

  const { face, edge: edgeColor } = ringColors[ring];
  const faceHeight = height - edge;
  const roundEnds = { borderRadius: height / 2 };

  return (
    <Animated.View
      style={[
        styles.ring,
        roundEnds,
        { width, height, backgroundColor: edgeColor },
        isPickedUp && styles.pickedUp,
        isDragged && styles.dragged,
        slideStyle,
      ]}
    >
      {isHinted && !isDragged && (
        <View style={[styles.hintEdge, { borderRadius: height / 2 + hintEdge }]} />
      )}
      <View style={[styles.face, roundEnds, { height: faceHeight, backgroundColor: face }]}>
        <Svg width={Math.min(width, faceHeight * 1.84)} height="92%" viewBox="0 0 60 30">
          <RingFace />
        </Svg>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  ring: { position: 'absolute', top: 0, left: 0 },
  pickedUp: { zIndex: 1 },
  dragged: { boxShadow: '0 14px 22px rgba(0, 0, 0, 0.4)' },
  face: { alignItems: 'center', justifyContent: 'center' },
  hintEdge: {
    position: 'absolute',
    top: -hintEdge,
    bottom: -hintEdge,
    left: -hintEdge,
    right: -hintEdge,
    borderWidth: hintEdge,
    borderColor: hanoiTowerColors.hintedRing,
  },
});
