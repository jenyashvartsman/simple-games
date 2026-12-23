import { useEffect, useEffectEvent, useRef } from 'react';
import { Platform } from 'react-native';

import { durations } from '@/shared/theme/theme';

import type { Direction } from '../logic/maze.types';

const arrowKeys: Partial<Record<string, Direction>> = {
  ArrowUp: 'up',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowDown: 'down',
};

/** Steps with the arrow keys, wherever the focus is. Web only: phones do not report these keys. */
export function useArrowKeys(isActive: boolean, onStep: (direction: Direction) => void) {
  const lastStepTime = useRef(0);

  const pressKey = useEffectEvent((event: KeyboardEvent) => {
    const direction = arrowKeys[event.key];
    // With another key it is a shortcut, such as Alt and Left to go back.
    if (!direction || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    // Arrow keys would also scroll the screen.
    event.preventDefault();
    // A key that is held down repeats faster than the Mouse walks.
    if (event.repeat && event.timeStamp - lastStepTime.current < durations.mouseStep) return;
    lastStepTime.current = event.timeStamp;
    onStep(direction);
  });

  useEffect(() => {
    if (Platform.OS !== 'web' || !isActive) return;
    const listener = (event: KeyboardEvent) => pressKey(event);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [isActive]);
}
