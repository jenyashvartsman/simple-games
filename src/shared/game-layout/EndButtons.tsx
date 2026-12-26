import { StyleSheet, View } from 'react-native';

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
  /** Next to each other instead of below each other, with the large one on the right. */
  isInRow?: boolean;
};

/** The two buttons at the end of a level or a picture. */
export function EndButtons({
  layout,
  nextLabel,
  onNext,
  againLabel,
  onAgain,
  isInRow,
}: EndButtonsProps) {
  const { button, isShort } = layout;
  const largeButton = isInRow && {
    height: button.playing,
    labelSize: isShort ? button.labelSize : 34,
    placeStyle: { minWidth: isShort ? 200 : 300 },
  };
  return (
    <View style={isInRow && styles.row}>
      <GameButton
        layout={layout}
        label={nextLabel}
        height={button.next}
        onPress={onNext}
        {...largeButton}
      />
      <PlayAgainButton label={againLabel} textSize={19} onPress={onAgain} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row-reverse', alignItems: 'center', gap: 20 },
});
