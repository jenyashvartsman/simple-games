import type { Level } from '../game.types';
import type { Word } from './logic/word.types';
import { easyWords } from './words/easyWords';
import { hardWords } from './words/hardWords';
import { mediumWords } from './words/mediumWords';
import { wordMixText } from './wordMixText';

export type WordMixLevel = Level & {
  /** Every Word a Play Session at this level can use. They all have the same length. */
  wordList: readonly Word[];
};

const wordListLevel = (id: string, name: string, wordList: readonly Word[]): WordMixLevel => ({
  id,
  name,
  detail: wordMixText.levels.wordLength(wordList[0].length),
  wordList,
});

export const wordMixLevels: readonly [WordMixLevel, ...WordMixLevel[]] = [
  wordListLevel('easy', wordMixText.levels.easy, easyWords),
  wordListLevel('medium', wordMixText.levels.medium, mediumWords),
  wordListLevel('hard', wordMixText.levels.hard, hardWords),
];

/** The app shell passes plain Levels around, so this looks up their Word List. */
export function findWordList(level: Level): readonly Word[] {
  const { wordList } = wordMixLevels.find(({ id }) => id === level.id) ?? wordMixLevels[0];
  return wordList;
}
