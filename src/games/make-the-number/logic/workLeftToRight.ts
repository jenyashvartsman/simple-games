import type { FullAnswer } from './puzzle.types';

/** What a child gets who does not know yet that × goes first. */
export function workLeftToRight({ numbers, signs }: FullAnswer): number {
  return signs.reduce((total, sign, index) => {
    const nextNumber = numbers[index + 1];
    if (sign === '×') return total * nextNumber;
    return sign === '+' ? total + nextNumber : total - nextNumber;
  }, numbers[0]);
}
