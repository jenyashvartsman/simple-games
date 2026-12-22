import { blockSwapGame } from './block-swap/blockSwapGame';
import type { Game, Level } from './game.types';

/** All games, in the order the Games Directory shows them. */
export const gamesDirectory: readonly Game[] = [blockSwapGame];

export function findGame(gameId: string): Game | undefined {
  return gamesDirectory.find((game) => game.id === gameId);
}

export function findLevel(game: Game, levelId: string): Level | undefined {
  return game.levels.find((level) => level.id === levelId);
}
