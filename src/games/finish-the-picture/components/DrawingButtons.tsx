import { StyleSheet, View } from 'react-native';

import { GameButton } from '@/shared/game-layout/GameButton';
import type { GameLayoutSizes } from '@/shared/game-layout/useGameLayout';

import { finishThePictureColors } from '../finishThePictureColors';
import { finishThePictureText } from '../finishThePictureText';

type DrawingButtonsProps = {
  layout: GameLayoutSizes;
  /** False until the child has drawn something. */
  hasLines: boolean;
  onUndo: () => void;
  onDone: () => void;
};

/** Undo and Done. In the panel of wide windows, Done is above Undo if there is room. */
export function DrawingButtons({ layout, hasLines, onUndo, onDone }: DrawingButtonsProps) {
  const { undo, done } = finishThePictureText.play;
  const isStacked = layout.isWide && !layout.isShort;
  const undoButton = (
    <GameButton
      key="undo"
      layout={layout}
      label={undo}
      backgroundColor={finishThePictureColors.undoButton}
      isDisabled={!hasLines}
      placeStyle={!isStacked && (layout.isWide ? styles.undoInPanel : styles.undo)}
      onPress={onUndo}
    />
  );
  const doneButton = (
    <GameButton
      key="done"
      layout={layout}
      label={done}
      isDisabled={!hasLines}
      placeStyle={!isStacked && styles.done}
      onPress={onDone}
    />
  );

  // In the order in which they are seen, which is also the keyboard's.
  return (
    <View style={[styles.buttons, !isStacked && styles.row]}>
      {isStacked ? [doneButton, undoButton] : [undoButton, doneButton]}
    </View>
  );
}

const styles = StyleSheet.create({
  buttons: { gap: 10 },
  row: { flexDirection: 'row' },
  undo: { flex: 1 },
  // The panel is narrow, so Undo needs more of it.
  undoInPanel: { flex: 1.5 },
  done: { flex: 2 },
});
