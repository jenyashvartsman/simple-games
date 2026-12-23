import { blockSwapGame } from './block-swap/blockSwapGame';
import type { Game, Level } from './game.types';
import { gardenMazeGame } from './garden-maze/gardenMazeGame';

/** All games, in the order the Games Directory shows them. */
export const gamesDirectory: readonly Game[] = [blockSwapGame, gardenMazeGame];

export function findGame(gameId: string): Game | undefined {
  return gamesDirectory.find((game) => game.id === gameId);
}

export function findLevel(game: Game, levelId: string): Level | undefined {
  return game.levels.find((level) => level.id === levelId);
}
