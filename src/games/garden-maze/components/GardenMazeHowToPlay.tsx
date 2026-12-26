import { HowToPlayText } from '@/shared/components/HowToPlayText';

import { gardenMazeText } from '../gardenMazeText';

/** Text only: the game picture above it already shows the mouse, the arrows and the cheese. */
export function GardenMazeHowToPlay() {
  return <HowToPlayText text={gardenMazeText.howToPlay} />;
}
