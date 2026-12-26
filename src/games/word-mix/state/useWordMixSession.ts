import { useEffect, useEffectEvent, useReducer } from 'react';

import type { Result } from '../../game.types';
import { isWordSolved } from '../logic/isWordSolved';
import { mixLetters } from '../logic/mixLetters';
import { pickWords } from '../logic/pickWords';
import type { Word } from '../logic/word.types';
import { findCurrentWord, isLastWord, startSession, wordMixReducer } from './wordMixReducer';

/** Only says that the level is finished: Word Mix measures nothing. */
const finishedResult: Result = 1;

const pickMixedWords = (wordList: readonly Word[]) => pickWords(wordList).map(mixLetters);

/** One Play Session of Word Mix, starting with new Words. */
export function useWordMixSession(wordList: readonly Word[], onFinish: (result: Result) => void) {
  const [session, dispatch] = useReducer(wordMixReducer, wordList, (list) =>
    startSession(pickMixedWords(list)),
  );
  const mixedWord = findCurrentWord(session);
  const isSolved = isWordSolved(mixedWord);
  const isWrong = !isSolved && !mixedWord.places.includes(null);
  const isFinished = isSolved && isLastWord(session);

  const finish = useEffectEvent(() => onFinish(finishedResult));
  // Runs once per Play Session: Play again starts with an unsolved Word.
  useEffect(() => {
    if (isFinished) finish();
  }, [isFinished]);

  return {
    mixedWord,
    /** Counted from 1. */
    wordNumber: session.wordIndex + 1,
    wordCount: session.mixedWords.length,
    isSolved,
    isWrong,
    isFinished,
    placeLetter: (mixPosition: number) => dispatch({ type: 'placeLetter', mixPosition }),
    takeBackLetter: (placeIndex: number) => dispatch({ type: 'takeBackLetter', placeIndex }),
    /** Into a Place, or back to the Mix with null. */
    dropLetter: (mixPosition: number, placeIndex: number | null) =>
      dispatch({ type: 'dropLetter', mixPosition, placeIndex }),
    giveHint: () => dispatch({ type: 'giveHint' }),
    nextWord: () => dispatch({ type: 'nextWord' }),
    playAgain: () => dispatch({ type: 'playAgain', newMixedWords: pickMixedWords(wordList) }),
  };
}
