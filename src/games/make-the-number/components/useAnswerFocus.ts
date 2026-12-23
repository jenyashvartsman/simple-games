import { useEffect, useEffectEvent, useRef, type ComponentRef } from 'react';
import { Platform, type View } from 'react-native';

import type { Puzzle, Sign } from '../logic/puzzle.types';

type Button = ComponentRef<typeof View>;

/** What the child just did. Placed Signs and Hint are not here: their buttons stay. */
type AnswerMove =
  | { type: 'placedNumber'; number: number }
  | { type: 'takenBack'; numberOrSign: number | Sign }
  | { type: 'newPuzzle' }
  | { type: 'other' };

const isPlayingByKeyboard = () =>
  Platform.OS === 'web' && document.activeElement?.matches(':focus-visible') === true;

/**
 * Keeps keyboard focus in the game on the web, where the button just used is often gone after a
 * move. Call `beforeMove` before each move.
 */
export function useAnswerFocus(puzzle: Puzzle, isSolved: boolean) {
  const answerRow = useRef<Button>(null);
  const pickButtons = useRef(new Map<number | Sign, Button>());
  const lastMove = useRef<AnswerMove | null>(null);

  const findNextButton = useEffectEvent((move: AnswerMove) => {
    // The Next button is right after the Answer.
    if (isSolved) return answerRow.current;

    const { numbers, answer } = puzzle;
    switch (move.type) {
      case 'placedNumber': {
        // One Number is always left over, so there is a next one.
        const placedIndex = numbers.indexOf(move.number);
        const nextNumber = [...numbers.slice(placedIndex + 1), ...numbers].find(
          (number) => !answer.numbers.includes(number),
        );
        return nextNumber === undefined ? undefined : pickButtons.current.get(nextNumber);
      }
      case 'takenBack':
        return pickButtons.current.get(move.numberOrSign);
      case 'newPuzzle':
        return pickButtons.current.get(numbers[0]);
      case 'other':
        return undefined;
    }
  });

  useEffect(() => {
    const move = lastMove.current;
    lastMove.current = null;
    if (move) findNextButton(move)?.focus();
  }, [puzzle]);

  return {
    answerRow,
    keepPickButton: (numberOrSign: number | Sign, button: Button | null) => {
      if (button) pickButtons.current.set(numberOrSign, button);
      else pickButtons.current.delete(numberOrSign);
    },
    beforeMove: (move: AnswerMove) => {
      lastMove.current = isPlayingByKeyboard() ? move : null;
    },
  };
}
