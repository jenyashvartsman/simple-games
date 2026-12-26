import { useRef } from 'react';
import { Platform, type GestureResponderEvent, type PointerEvent } from 'react-native';

/** A finger that moves less than this is a tap, in px. */
const tapDistance = 6;

type Steering = {
  isBallWaiting: boolean;
  /** How far the mouse is from the left of the Board, in px. */
  onFollowMouse: (x: number) => void;
  /** How far the finger has moved since the last call, in px. */
  onDrag: (distance: number) => void;
  onLaunch: () => void;
};

type Finger = {
  id: string;
  /** Where the Paddle has followed it to. */
  x: number;
  isMouse: boolean;
  /** Whether letting go launches a waiting Ball. */
  launches: boolean;
};

/** Browsers send a pressed mouse button as if it was a finger. */
const isFromMouse = ({ nativeEvent }: GestureResponderEvent) =>
  Platform.OS === 'web' && (nativeEvent as { type?: string }).type?.startsWith('mouse') === true;

/** Slides the Paddle: a finger drags it, so a tap does nothing, and it follows the mouse. */
export function useSteering({ isBallWaiting, onFollowMouse, onDrag, onLaunch }: Steering) {
  /** The finger or the pressed mouse that steers. Others are ignored. */
  const finger = useRef<Finger | null>(null);

  const letGo = () => {
    const launches = finger.current?.launches;
    finger.current = null;
    if (launches) onLaunch();
  };

  return {
    onStartShouldSetResponder: () => true,
    onResponderStart: (event: GestureResponderEvent) => {
      if (finger.current) return;
      const { identifier, pageX, locationX } = event.nativeEvent;
      const isMouse = isFromMouse(event);
      // A click launches the Ball, but not when the Ball drops with the button already pressed.
      const launches = isMouse && isBallWaiting;
      finger.current = { id: String(identifier), x: pageX, isMouse, launches };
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
      const isDragging = steering.launches;
      if (!isDragging && Math.abs(distance) < tapDistance) return;
      finger.current = { ...steering, x: moved.pageX, launches: true };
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
