import type { Game } from '../game.types';
import { blockSwapLevels } from './blockSwapLevels';
import { blockSwapText } from './blockSwapText';
import { BlockSwapHowToPlay } from './components/BlockSwapHowToPlay';
import { BlockSwapPicture } from './components/BlockSwapPicture';
import { BlockSwapPlay } from './components/BlockSwapPlay';

export const blockSwapGame: Game = {
  id: 'block-swap',
  name: blockSwapText.name,
  shortDescription: blockSwapText.shortDescription,
  Picture: BlockSwapPicture,
  pictureLabel: blockSwapText.pictureLabel,
  isPictureDark: true,
  HowToPlay: BlockSwapHowToPlay,
  levels: blockSwapLevels,
  // A Result is the number of Moves, so fewer is better.
  isBetterResult: (moves, bestMoves) => moves < bestMoves,
  formatBestResult: (moves) => String(moves),
  Play: BlockSwapPlay,
};
