import { pegs, starPeg, type Move, type Peg, type Tower } from './tower.types';

/** The next Move of the shortest way to the Star Peg, or null when the Tower is already there. */
export function findBestMove(tower: Tower): Move | null {
  let bestMove: Move | null = null;
  let goal = starPeg;
  // The biggest Ring that is not at its goal has to move there. For that, all smaller Rings must
  // first be on the third Peg, so that becomes their goal.
  for (let ring = tower.length - 1; ring >= 0; ring--) {
    if (tower[ring] === goal) continue;
    bestMove = { ring, peg: goal };
    goal = findOtherPeg(tower[ring], goal);
  }
  return bestMove;
}

function findOtherPeg(pegA: Peg, pegB: Peg): Peg {
  return pegs.find((peg) => peg !== pegA && peg !== pegB) ?? starPeg;
}
