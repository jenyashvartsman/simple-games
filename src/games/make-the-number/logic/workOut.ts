import type { FullAnswer } from './puzzle.types';

/** What an Answer makes. × goes before + and −, as in school. */
export function workOut({ numbers, signs }: FullAnswer): number {
  let total = 0;
  let part = numbers[0];
  let direction = 1;
  signs.forEach((sign, index) => {
    const nextNumber = numbers[index + 1];
    if (sign === '×') {
      part *= nextNumber;
      return;
    }
    total += direction * part;
    part = nextNumber;
    direction = sign === '+' ? 1 : -1;
  });
  return total + direction * part;
}
