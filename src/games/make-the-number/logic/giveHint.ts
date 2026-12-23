import { isPuzzleSolved } from './isPuzzleSolved';
import type { FullAnswer, Puzzle } from './puzzle.types';
import { workOut } from './workOut';

/** Finds the right Answer closest to the child's, and puts right the first Place that differs. */
export function giveHint(puzzle: Puzzle): Puzzle {
  if (isPuzzleSolved(puzzle)) return puzzle;

  const { answer } = puzzle;
  const closest = findClosestAnswer(puzzle);
  const wrongNumber = answer.numbers.findIndex((number, i) => number !== closest.numbers[i]);
  const wrongSign = answer.signs.findIndex((sign, i) => sign !== closest.signs[i]);

  // A Sign comes after the Number with the same index.
  const isNumberFirst = wrongNumber !== -1 && (wrongSign === -1 || wrongNumber <= wrongSign);
  if (isNumberFirst) {
    const rightNumber = closest.numbers[wrongNumber];
    const numbers = answer.numbers.map((number, index) => {
      if (index === wrongNumber) return rightNumber;
      // Each Number can be used once, so it leaves any other Place it was in.
      return number === rightNumber ? null : number;
    });
    return { ...puzzle, answer: { ...answer, numbers } };
  }
  const signs = answer.signs.map((sign, index) =>
    index === wrongSign ? closest.signs[wrongSign] : sign,
  );
  return { ...puzzle, answer: { ...answer, signs } };
}

/** Tries every Answer that could have more Places in common with the child's than the best so far. */
function findClosestAnswer({ target, numbers, signs, knownAnswer, answer }: Puzzle): FullAnswer {
  const placeCount = answer.numbers.length + answer.signs.length;
  let closest = knownAnswer;
  let mostInCommon =
    knownAnswer.numbers.filter((number, i) => number === answer.numbers[i]).length +
    knownAnswer.signs.filter((sign, i) => sign === answer.signs[i]).length;

  const tryNextPlace = (tried: FullAnswer, inCommon: number) => {
    const placesLeft = placeCount - tried.numbers.length - tried.signs.length;
    if (inCommon + placesLeft <= mostInCommon) return;
    if (placesLeft === 0) {
      if (workOut(tried) !== target) return;
      closest = tried;
      mostInCommon = inCommon;
      return;
    }
    if (tried.numbers.length === tried.signs.length) {
      const place = answer.numbers[tried.numbers.length];
      for (const number of numbers) {
        if (tried.numbers.includes(number)) continue;
        tryNextPlace(
          { ...tried, numbers: [...tried.numbers, number] },
          inCommon + (number === place ? 1 : 0),
        );
      }
    } else {
      const place = answer.signs[tried.signs.length];
      for (const sign of signs) {
        tryNextPlace(
          { ...tried, signs: [...tried.signs, sign] },
          inCommon + (sign === place ? 1 : 0),
        );
      }
    }
  };
  tryNextPlace({ numbers: [], signs: [] }, 0);
  return closest;
}
