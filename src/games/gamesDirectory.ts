import { blockSwapGame } from './block-swap/blockSwapGame';
import { brickBreakerGame } from './brick-breaker/brickBreakerGame';
import { connectTheDotsGame } from './connect-the-dots/connectTheDotsGame';
import { finishThePictureGame } from './finish-the-picture/finishThePictureGame';
import type { Game, Level } from './game.types';
import { gardenMazeGame } from './garden-maze/gardenMazeGame';
import { hanoiTowerGame } from './hanoi-tower/hanoiTowerGame';
import { makeTheNumberGame } from './make-the-number/makeTheNumberGame';
import { spaceFighterGame } from './space-fighter/spaceFighterGame';
import { wordMixGame } from './word-mix/wordMixGame';

/** All games, in the order the Games Directory shows them. */
export const gamesDirectory: readonly Game[] = [
  blockSwapGame,
  gardenMazeGame,
  wordMixGame,
  makeTheNumberGame,
  finishThePictureGame,
  connectTheDotsGame,
  hanoiTowerGame,
  brickBreakerGame,
  spaceFighterGame,
];

export function findGame(gameId: string): Game | undefined {
  return gamesDirectory.find((game) => game.id === gameId);
}

export function findLevel(game: Game, levelId: string): Level | undefined {
  return game.levels.find((level) => level.id === levelId);
}
