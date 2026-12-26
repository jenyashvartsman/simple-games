import { View } from 'react-native';

import { PlayAgainButton } from '../components/PlayAgainButton';
import { GameButton } from './GameButton';
import type { GameLayoutSizes } from './useGameLayout';

type EndButtonsProps = {
  layout: GameLayoutSizes;
  /** Such as "Next: Medium" or "All games". */
  nextLabel: string;
  onNext: () => void;
  /** Such as "Play again" or "Draw it again". */
  againLabel: string;
  onAgain: () => void;
};

/** The two buttons at the end of a level or a picture. */
export function EndButtons({ layout, nextLabel, onNext, againLabel, onAgain }: EndButtonsProps) {
  return (
    <View>
      <GameButton layout={layout} label={nextLabel} height={layout.button.next} onPress={onNext} />
      <PlayAgainButton label={againLabel} textSize={19} onPress={onAgain} />
    </View>
  );
}
