import { dropLetter } from '../logic/dropLetter';
import { giveHint } from '../logic/giveHint';
import { isWordSolved } from '../logic/isWordSolved';
import { placeLetter } from '../logic/placeLetter';
import { takeBackLetter } from '../logic/takeBackLetter';
import type { MixedWord } from '../logic/word.types';

export type WordMixSession = {
  /** Every Word of the Play Session, in order. */
  mixedWords: readonly MixedWord[];
  /** The Word the child is working on, counted from 0. */
  wordIndex: number;
};

export type WordMixAction =
  | { type: 'placeLetter'; mixPosition: number }
  | { type: 'takeBackLetter'; placeIndex: number }
  | { type: 'dropLetter'; mixPosition: number; placeIndex: number | null }
  | { type: 'giveHint' }
  | { type: 'nextWord' }
  | { type: 'playAgain'; newMixedWords: readonly MixedWord[] };

export function startSession(mixedWords: readonly MixedWord[]): WordMixSession {
  return { mixedWords, wordIndex: 0 };
}

export function findCurrentWord({ mixedWords, wordIndex }: WordMixSession): MixedWord {
  return mixedWords[wordIndex];
}

export function isLastWord({ mixedWords, wordIndex }: WordMixSession): boolean {
  return wordIndex === mixedWords.length - 1;
}

export function wordMixReducer(session: WordMixSession, action: WordMixAction): WordMixSession {
  const currentWord = findCurrentWord(session);

  switch (action.type) {
    case 'placeLetter':
      return changeCurrentWord(session, placeLetter(currentWord, action.mixPosition));
    case 'takeBackLetter':
      return changeCurrentWord(session, takeBackLetter(currentWord, action.placeIndex));
    case 'dropLetter':
      return changeCurrentWord(
        session,
        dropLetter(currentWord, action.mixPosition, action.placeIndex),
      );
    case 'giveHint':
      return changeCurrentWord(session, giveHint(currentWord));
    case 'nextWord':
      // A quick second tap must not skip a Word.
      if (!isWordSolved(currentWord) || isLastWord(session)) return session;
      return { ...session, wordIndex: session.wordIndex + 1 };
    case 'playAgain':
      return startSession(action.newMixedWords);
  }
}

function changeCurrentWord(session: WordMixSession, changedWord: MixedWord): WordMixSession {
  if (changedWord === findCurrentWord(session)) return session;
  return {
    ...session,
    mixedWords: session.mixedWords.map((mixedWord, index) =>
      index === session.wordIndex ? changedWord : mixedWord,
    ),
  };
}
