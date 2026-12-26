import { HowToPlayText } from '@/shared/components/HowToPlayText';

import { finishThePictureText } from '../finishThePictureText';

/** Text only: the game picture above it already shows a half being drawn. */
export function FinishThePictureHowToPlay() {
  return <HowToPlayText text={finishThePictureText.howToPlay} />;
}
