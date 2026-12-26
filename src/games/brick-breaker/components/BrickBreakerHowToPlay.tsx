import { HowToPlayText } from '@/shared/components/HowToPlayText';

import { brickBreakerText } from '../brickBreakerText';

/** Text only: the game picture above it already shows the Ball on its way to a Brick. */
export function BrickBreakerHowToPlay() {
  return <HowToPlayText text={brickBreakerText.howToPlay} />;
}
