import { useRef } from 'react';
import { Platform, type GestureResponderEvent, type PointerEvent } from 'react-native';

/** A finger that moves less than this is a tap, in px. */
const tapDistance = 6;

type Steering = {
  /** Whether the game waits for the child to start it. */
  isWaiting: boolean;
  /** How far the mouse is from the left of the play area, in px. */
  onFollowMouse: (x: number) => void;
  /** How far the finger has moved since the last call, in px. */
  onDrag: (distance: number) => void;
  onStart: () => void;
};

type Finger = {
  id: string;
  /** Where the game has followed it to. */
  x: number;
  isMouse: boolean;
  /** Whether letting go starts a waiting game. */
  starts: boolean;
};

/** Browsers send a pressed mouse button as if it was a finger. */
const isFromMouse = ({ nativeEvent }: GestureResponderEvent) =>
  Platform.OS === 'web' && (nativeEvent as { type?: string }).type?.startsWith('mouse') === true;

/**
 * Slides something from side to side, such as a Paddle or a Ship: a finger drags it, so a tap does
 * nothing, and it follows the mouse.
 */
export function useSteering({ isWaiting, onFollowMouse, onDrag, onStart }: Steering) {
  /** The finger or the pressed mouse that steers. Others are ignored. */
  const finger = useRef<Finger | null>(null);

  const letGo = () => {
    const starts = finger.current?.starts;
    finger.current = null;
    if (starts) onStart();
  };

  return {
    onStartShouldSetResponder: () => true,
    onResponderStart: (event: GestureResponderEvent) => {
      if (finger.current) return;
      const { identifier, pageX, locationX } = event.nativeEvent;
      const isMouse = isFromMouse(event);
      // A click starts, but not when the game begins to wait with the button already pressed.
      const starts = isMouse && isWaiting;
      finger.current = { id: String(identifier), x: pageX, isMouse, starts };
      if (isMouse) onFollowMouse(locationX);
    },
    onResponderMove: ({ nativeEvent }: GestureResponderEvent) => {
      const steering = finger.current;
      const moved = nativeEvent.touches.find(
        ({ identifier }) => String(identifier) === steering?.id,
      );
      if (!steering || !moved) return;
      if (steering.isMouse) {
        onFollowMouse(moved.locationX);
        return;
      }
      const distance = moved.pageX - steering.x;
      const isDragging = steering.starts;
      if (!isDragging && Math.abs(distance) < tapDistance) return;
      finger.current = { ...steering, x: moved.pageX, starts: true };
      onDrag(distance);
    },
    // The finger is lifted while another still touches the screen.
    onResponderEnd: ({ nativeEvent: { identifier, touches } }: GestureResponderEvent) => {
      if (touches.length > 0 && String(identifier) === finger.current?.id) letGo();
    },
    onResponderRelease: letGo,
    onResponderTerminate: () => {
      finger.current = null;
    },
    // Scrolling must not take over.
    onResponderTerminationRequest: () => false,
    // A mouse steers without a button pressed.
    onPointerMove:
      Platform.OS === 'web'
        ? ({ nativeEvent }: PointerEvent) => {
            if (nativeEvent.pointerType === 'mouse') onFollowMouse(nativeEvent.offsetX);
          }
        : undefined,
  };
}
