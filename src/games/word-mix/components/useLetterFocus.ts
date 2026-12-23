import { useEffect, useEffectEvent, useRef, type ComponentRef } from 'react';
import { Platform, type View } from 'react-native';

import type { MixedWord } from '../logic/word.types';

type Button = ComponentRef<typeof View>;

/** What the child just did, and with which Letter of the Mix. */
type LetterMove =
  | { type: 'placed'; mixPosition: number }
  | { type: 'takenBack'; mixPosition: number }
  | { type: 'hinted' }
  | { type: 'newWord' };

const isPlayingByKeyboard = () =>
  Platform.OS === 'web' && document.activeElement?.matches(':focus-visible') === true;

/**
 * Keeps keyboard focus in the game on the web, where the button just used is often gone after a
 * move. Call `beforeMove` before each move.
 */
export function useLetterFocus(mixedWord: MixedWord, isSolved: boolean) {
  const wordRow = useRef<Button>(null);
  const mixButtons = useRef(new Map<number, Button>());
  const placeButtons = useRef(new Map<number, Button>());
  const lastMove = useRef<LetterMove | null>(null);

  const findNextButton = useEffectEvent((move: LetterMove) => {
    // The Next button is right after the row of Places.
    if (isSolved) return wordRow.current;

    const { mix, places } = mixedWord;
    switch (move.type) {
      case 'placed': {
        const nextLetter = mix
          .map((_, index) => (move.mixPosition + 1 + index) % mix.length)
          .find((mixPosition) => !places.includes(mixPosition));
        return nextLetter === undefined
          ? placeButtons.current.get(places.indexOf(move.mixPosition))
          : mixButtons.current.get(nextLetter);
      }
      case 'takenBack':
        return mixButtons.current.get(move.mixPosition);
      case 'newWord':
        return mixButtons.current.get(0);
      case 'hinted':
        // The Hint button is still there.
        return undefined;
    }
  });

  useEffect(() => {
    const move = lastMove.current;
    lastMove.current = null;
    if (move) findNextButton(move)?.focus();
  }, [mixedWord]);

  const keepButton = (buttons: Map<number, Button>, position: number, button: Button | null) => {
    if (button) buttons.set(position, button);
    else buttons.delete(position);
  };

  return {
    wordRow,
    keepMixButton: (mixPosition: number, button: Button | null) =>
      keepButton(mixButtons.current, mixPosition, button),
    keepPlaceButton: (placeIndex: number, button: Button | null) =>
      keepButton(placeButtons.current, placeIndex, button),
    beforeMove: (move: LetterMove) => {
      lastMove.current = isPlayingByKeyboard() ? move : null;
    },
  };
}
