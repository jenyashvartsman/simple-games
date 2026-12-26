import { useRef, type ComponentRef, type ReactNode, type Ref } from 'react';
import {
  Platform,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type NativeTouchEvent,
  type ViewStyle,
} from 'react-native';
import Svg from 'react-native-svg';

import { useFocusRing } from '@/shared/components/useFocusRing';

import { hanoiTowerColors } from '../hanoiTowerColors';
import { hanoiTowerText } from '../hanoiTowerText';
import { canPutRing } from '../logic/canPutRing';
import { findPegAt } from '../logic/findPegAt';
import {
  findPegCenter,
  findRingPlace,
  findRingSize,
  findWaitingPlace,
  keepOnStand,
  type StandPlace,
} from '../logic/findRingPlace';
import { findTopRing } from '../logic/findTopRing';
import { pegs, starPeg, type Peg, type Ring as RingNumber } from '../logic/tower.types';
import type { HanoiTowerPlaySession } from '../state/useHanoiTowerSession';
import { PegButton, type PegLight } from './PegButton';
import { PegStar } from './PegStar';
import { Ring } from './Ring';
import { messageTop, type HanoiTowerLayout } from './useHanoiTowerLayout';

/** A finger that moves less than this, in px, taps. */
const tapDistance = 10;

/** The finger, pen or mouse that moves a Ring. Others are ignored. */
type StandTouch = {
  id: string;
  start: { x: number; y: number };
  peg: Peg;
  /** True once the finger has gone too far for a tap. */
  hasMoved: boolean;
  /** The Ring under the finger, or null while this may be a tap for a Ring already picked up. */
  drag: { place: StandPlace; ringHeight: number; fromFinger: StandPlace } | null;
};

type StandProps = {
  ref?: Ref<ComponentRef<typeof View>>;
  firstPegButton?: Ref<ComponentRef<typeof View>>;
  session: HanoiTowerPlaySession;
  size: HanoiTowerLayout['size'];
  /** Shown at the top of the Stand on wide windows. */
  message?: ReactNode;
  /** A Peg chosen by keyboard or screen reader. */
  onPressPeg: (peg: Peg) => void;
};

/** The three Pegs with their Rings, where the child drags and taps. */
export function Stand({ ref, firstPegButton, session, size, message, onPressPeg }: StandProps) {
  const { tower, pickedUpRing, draggedTo, hint, isMoved } = session;
  const { width, height, cornerRadius, ringEdge, pegWidth, pegHeight, shape } = size;
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const touch = useRef<StandTouch | null>(null);

  const findPlace = ({ locationX, locationY }: NativeTouchEvent): StandPlace => ({
    x: (locationX / width) * 100,
    y: 100 - (locationY / height) * 100,
  });

  /** Holds a Ring where it was grabbed. If the finger is not on it, the Ring comes to the finger. */
  const grabRing = (ring: RingNumber, ringPlace: StandPlace, finger: StandPlace) => {
    const ringHeight = findRingSize(tower.length, ring, shape).height;
    const isFingerNear = Math.abs(ringPlace.y - finger.y) <= ringHeight;
    const fromFinger = {
      x: ringPlace.x - finger.x,
      y: isFingerNear ? ringPlace.y - finger.y : 0,
    };
    return { place: ringPlace, ringHeight, fromFinger };
  };

  const dragTo = (drag: NonNullable<StandTouch['drag']>, finger: StandPlace) => {
    const { fromFinger, ringHeight } = drag;
    drag.place = keepOnStand(
      { x: finger.x + fromFinger.x, y: finger.y + fromFinger.y },
      ringHeight,
      shape.ringLimit,
    );
    session.dragRing(drag.place);
  };

  const startTouch = ({ nativeEvent }: GestureResponderEvent) => {
    if (touch.current) return;
    const finger = findPlace(nativeEvent);
    const peg = findPegAt(finger.x);
    const newTouch: StandTouch = {
      id: String(nativeEvent.identifier),
      start: { x: nativeEvent.locationX, y: nativeEvent.locationY },
      peg,
      hasMoved: false,
      drag: null,
    };
    if (pickedUpRing === null) {
      const topRing = findTopRing(tower, peg);
      if (topRing === null) return;
      newTouch.drag = grabRing(topRing, findRingPlace(tower, topRing, shape), finger);
      session.pickUpRing(peg);
      dragTo(newTouch.drag, finger);
    }
    touch.current = newTouch;
  };

  /** A Ring waits above its Peg, but the child drags instead of tapping: that Ring, or another. */
  const startDragging = (peg: Peg, finger: StandPlace) => {
    if (pickedUpRing !== null && tower[pickedUpRing] === peg) {
      return grabRing(pickedUpRing, findWaitingPlace(tower, pickedUpRing, shape), finger);
    }
    const topRing = findTopRing(tower, peg);
    if (topRing === null) return null;
    session.pickUpRing(peg);
    return grabRing(topRing, findRingPlace(tower, topRing, shape), finger);
  };

  const moveTouch = ({ nativeEvent }: GestureResponderEvent) => {
    const current = touch.current;
    const moved = nativeEvent.touches.find(({ identifier }) => String(identifier) === current?.id);
    if (!current || !moved) return;

    const finger = findPlace(moved);
    const { start } = current;
    if (Math.hypot(moved.locationX - start.x, moved.locationY - start.y) > tapDistance) {
      if (!current.hasMoved && !current.drag) current.drag = startDragging(current.peg, finger);
      current.hasMoved = true;
    }
    if (current.drag) dragTo(current.drag, finger);
  };

  const finishTouch = ({ nativeEvent }: GestureResponderEvent) => {
    const current = touch.current;
    if (!current) return;
    touch.current = null;
    if (!current.drag) session.tapPeg(findPegAt(findPlace(nativeEvent).x));
    else if (current.hasMoved) session.putRing(findPegAt(current.drag.place.x));
    else session.keepRingUp();
  };

  /**
   * The finger is lifted while another still touches the screen. The last finger is left to
   * `onResponderRelease`, because an interrupted touch comes here too.
   */
  const endTouch = (event: GestureResponderEvent) => {
    const { identifier, touches } = event.nativeEvent;
    if (touches.length > 0 && String(identifier) === touch.current?.id) finishTouch(event);
  };

  const interruptTouch = () => {
    if (touch.current?.drag) session.putRingBack();
    touch.current = null;
  };

  const pegUnderRing = draggedTo && findPegAt(draggedTo.x);
  const findLight = (peg: Peg): PegLight => {
    if (hint?.peg === peg) return 'bright';
    if (pickedUpRing === null || !canPutRing(tower, pickedUpRing, peg)) return 'none';
    return pegUnderRing === peg ? 'bright' : 'soft';
  };

  const describePeg = (peg: Peg): string => {
    const { play } = hanoiTowerText;
    const topRing = findTopRing(tower, peg);
    return [
      play.peg(peg + 1),
      peg === starPeg && play.withStar,
      play.rings(tower.filter((ringPeg) => ringPeg === peg).length),
      topRing !== null &&
        (topRing === pickedUpRing ? play.pickedUpRing : play.topRing)(topRing + 1),
      hint && tower[hint.ring] === peg && play.hintFrom,
      hint?.peg === peg && play.hintTo,
    ]
      .filter(Boolean)
      .join(', ');
  };

  const findPlaceOf = (ring: RingNumber): StandPlace => {
    if (ring !== pickedUpRing) return findRingPlace(tower, ring, shape);
    return draggedTo ?? findWaitingPlace(tower, ring, shape);
  };

  // While playing, screen readers find the buttons on the Pegs instead of the Stand.
  const movedLabel = isMoved && {
    accessible: true,
    role: 'img' as const,
    'aria-label': hanoiTowerText.moved.stand,
  };
  const playingCursor = draggedTo ? webStyles.dragging : webStyles.playing;

  return (
    <View
      ref={ref}
      {...movedLabel}
      tabIndex={-1}
      {...focusHandlers}
      onStartShouldSetResponder={() => !isMoved}
      onResponderStart={startTouch}
      onResponderMove={moveTouch}
      onResponderEnd={endTouch}
      onResponderRelease={finishTouch}
      onResponderTerminate={interruptTouch}
      // Scrolling must not take over a drag.
      onResponderTerminationRequest={() => false}
      style={[
        styles.stand,
        { width, height, borderRadius: cornerRadius },
        Platform.OS === 'web' && (isMoved ? webStyles.moved : playingCursor),
        isMoved && focusRingStyle,
      ]}
    >
      {!isMoved &&
        pegs.map((peg) => (
          <PegButton
            key={peg}
            ref={peg === 0 ? firstPegButton : undefined}
            peg={peg}
            label={describePeg(peg)}
            light={findLight(peg)}
            onPress={() => onPressPeg(peg)}
          />
        ))}
      <View aria-hidden importantForAccessibility="no-hide-descendants" style={styles.drawing}>
        {pegs.map((peg) => (
          <View
            key={peg}
            style={[
              styles.peg,
              {
                left: (findPegCenter(peg) / 100) * width - pegWidth / 2,
                width: pegWidth,
                height: `${pegHeight}%`,
              },
            ]}
          />
        ))}
        <View style={styles.base} />
        <View style={styles.star}>
          <Svg width="100%" height="100%" viewBox="0 0 24 24">
            <PegStar />
          </Svg>
        </View>
        {tower.map((_, ring) => (
          <Ring
            key={ring}
            ring={ring}
            place={findPlaceOf(ring)}
            size={findRingSize(tower.length, ring, shape)}
            standWidth={width}
            standHeight={height}
            edge={ringEdge}
            isPickedUp={ring === pickedUpRing}
            isDragged={ring === pickedUpRing && draggedTo !== null}
            isHinted={ring === hint?.ring}
          />
        ))}
      </View>
      {message && <View style={styles.message}>{message}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  stand: { backgroundColor: hanoiTowerColors.stand, overflow: 'hidden' },
  drawing: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
  message: {
    position: 'absolute',
    top: `${messageTop}%`,
    left: 16,
    right: 16,
    pointerEvents: 'none',
  },
  peg: {
    position: 'absolute',
    bottom: '8%',
    borderTopLeftRadius: 99,
    borderTopRightRadius: 99,
    backgroundColor: hanoiTowerColors.peg,
  },
  base: {
    position: 'absolute',
    left: '2.5%',
    bottom: '3%',
    width: '95%',
    height: '9%',
    borderRadius: 12,
    backgroundColor: hanoiTowerColors.base,
  },
  star: {
    position: 'absolute',
    left: `${findPegCenter(starPeg) - 5}%`,
    bottom: '3.6%',
    width: '10%',
    height: '8%',
  },
});

// Browsers would otherwise scroll or select text while the child drags.
const webStyles = {
  playing: { cursor: 'grab', touchAction: 'none', userSelect: 'none' } as unknown as ViewStyle,
  dragging: { cursor: 'grabbing', touchAction: 'none', userSelect: 'none' } as unknown as ViewStyle,
  moved: { userSelect: 'none' } as ViewStyle,
};
