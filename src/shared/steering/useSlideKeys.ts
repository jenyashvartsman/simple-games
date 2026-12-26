import { useEffect, useEffectEvent, useState } from 'react';
import { Platform } from 'react-native';

/** Which way to slide: -1 is left, and 1 is right. */
export type SlideDirection = -1 | 0 | 1;

const slideKeys: Partial<Record<string, SlideDirection>> = { ArrowLeft: -1, ArrowRight: 1 };

type SlideKeys = {
  /** Any key that plays. */
  onPress: () => void;
  /** Space, or the arrow up. */
  onStart: () => void;
};

const isOnButton = () => document.activeElement?.matches('button, [role="button"], a') === true;

/**
 * Slides something for as long as an arrow key is held, and starts a waiting game, wherever the
 * focus is. Web only: phones do not report these keys.
 */
export function useSlideKeys({ onPress, onStart }: SlideKeys): SlideDirection {
  const [heldKey, setHeldKey] = useState<string | null>(null);

  const pressKey = useEffectEvent((event: KeyboardEvent) => {
    const { key } = event;
    // With another key it is a shortcut, such as Alt and Left to go back.
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (slideKeys[key]) setHeldKey(key);
    // Space on a button presses that button.
    else if (key === 'ArrowUp' || (key === ' ' && !isOnButton())) onStart();
    else return;
    onPress();
    // These keys would also scroll the screen.
    event.preventDefault();
  });

  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const press = (event: KeyboardEvent) => pressKey(event);
    const release = ({ key }: KeyboardEvent) => setHeldKey((held) => (held === key ? null : held));
    const releaseAll = () => setHeldKey(null);
    window.addEventListener('keydown', press);
    window.addEventListener('keyup', release);
    // A key that is let go in another window is never reported.
    window.addEventListener('blur', releaseAll);
    return () => {
      window.removeEventListener('keydown', press);
      window.removeEventListener('keyup', release);
      window.removeEventListener('blur', releaseAll);
    };
  }, []);

  return (heldKey !== null && slideKeys[heldKey]) || 0;
}
