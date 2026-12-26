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
  againLabel?: string;
  /** Leave it out for the large button only. */
  onAgain?: () => void;
  /** Next to each other instead of below each other, with the large one on the right. */
  isInRow?: boolean;
  /** Larger on wide windows, for games with a single column. */
  isLarge?: boolean;
};

/** The two buttons at the end of a level or a picture. */
export function EndButtons({
  layout,
  nextLabel,
  onNext,
  againLabel,
  onAgain,
  isInRow = false,
  isLarge = isInRow,
}: EndButtonsProps) {
  const { button, isWide, isShort } = layout;
  const largeButton = isLarge &&
    isWide && { height: button.playing, labelSize: isShort ? button.labelSize : 34 };
  return (
    <View style={isInRow && styles.row}>
      <GameButton
        layout={layout}
        label={nextLabel}
        height={button.next}
        onPress={onNext}
        placeStyle={isInRow && { minWidth: isShort ? 200 : 300 }}
        {...largeButton}
      />
      {onAgain && againLabel !== undefined && (
        <PlayAgainButton label={againLabel} textSize={19} onPress={onAgain} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row-reverse', alignItems: 'center', gap: 20 },
});
