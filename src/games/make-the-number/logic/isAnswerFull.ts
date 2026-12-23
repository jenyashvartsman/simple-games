import type { Answer, FullAnswer } from './puzzle.types';

export function isAnswerFull(answer: Answer): answer is FullAnswer {
  return !answer.numbers.includes(null) && !answer.signs.includes(null);
}
