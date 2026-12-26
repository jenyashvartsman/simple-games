import { useRef } from 'react';
import { Platform, type GestureResponderEvent, type PointerEvent } from 'react-native';

type Steering = {
  isBallWaiting: boolean;
  /** How far the finger is from the left of the Board, in px. */
  onSteer: (x: number) => void;
  onLaunch: () => void;
};

/** Slides the Paddle with one finger or the mouse. Letting go launches a waiting Ball. */
export function useSteering({ isBallWaiting, onSteer, onLaunch }: Steering) {
  /** The finger that steers. Others are ignored. */
  const finger = useRef<{ id: string; launches: boolean } | null>(null);

  const letGo = () => {
    const launches = finger.current?.launches;
    finger.current = null;
    if (launches) onLaunch();
  };

  return {
    onStartShouldSetResponder: () => true,
    onResponderStart: ({ nativeEvent }: GestureResponderEvent) => {
      if (finger.current) return;
      // A finger that is down when the Ball drops must be lifted first, before it can launch.
      finger.current = { id: String(nativeEvent.identifier), launches: isBallWaiting };
      onSteer(nativeEvent.locationX);
    },
    onResponderMove: ({ nativeEvent }: GestureResponderEvent) => {
      const moved = nativeEvent.touches.find(
        ({ identifier }) => String(identifier) === finger.current?.id,
      );
      if (moved) onSteer(moved.locationX);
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
            if (nativeEvent.pointerType === 'mouse') onSteer(nativeEvent.offsetX);
          }
        : undefined,
  };
}
