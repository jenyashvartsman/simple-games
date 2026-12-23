import { Pressable, StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors, notReadyOpacity, radii, spaceUnit } from '@/shared/theme/theme';

import { finishThePictureColors } from '../finishThePictureColors';
import { finishThePictureText } from '../finishThePictureText';
import type { FinishThePictureLayout } from './useFinishThePictureLayout';

type PlayingPanelProps = {
  whatToDraw: string;
  /** False until the child has drawn something. */
  hasLines: boolean;
  screen: FinishThePictureLayout;
  onUndo: () => void;
  onDone: () => void;
};

export function PlayingPanel({ whatToDraw, hasLines, screen, onUndo, onDone }: PlayingPanelProps) {
  const { isWide, isSideBySide, isRoomy, titleSize } = screen;
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const { title, undo, done } = finishThePictureText.play;
  const textAlign = isSideBySide ? 'left' : 'center';

  return (
    <View style={{ gap: spaceUnit * (isRoomy ? 7 : 3) }}>
      <View style={{ gap: isRoomy ? 10 : 6 }}>
        <Heading
          style={[styles.title, { textAlign, fontSize: titleSize, lineHeight: titleSize * 1.05 }]}
        >
          {title}
        </Heading>
        <Body
          weight="bold"
          style={[styles.whatToDraw, isWide && styles.whatToDrawWide, { textAlign }]}
        >
          {whatToDraw}
        </Body>
      </View>
      <View style={styles.buttons}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={undo}
          disabled={!hasLines}
          onPress={onUndo}
          {...focusHandlers}
          style={[styles.undo, !hasLines && styles.notReady, focusRingStyle]}
        >
          <Heading accessibilityRole="none" numberOfLines={1} style={styles.undoLabel}>
            {undo}
          </Heading>
        </Pressable>
        <View style={styles.done}>
          <PrimaryButton label={done} isDisabled={!hasLines} onPress={onDone} onDark />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.textOnDark },
  whatToDraw: { fontSize: 19, lineHeight: 26, color: colors.textOnDark },
  whatToDrawWide: { fontSize: 22, lineHeight: 31 },
  buttons: { flexDirection: 'row', gap: spaceUnit * 3 },
  undo: {
    flex: 1,
    borderRadius: radii.md,
    backgroundColor: finishThePictureColors.undoButton,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notReady: { opacity: notReadyOpacity },
  // Grandstander sits high in its line, so this centers it.
  undoLabel: { fontSize: 28, paddingTop: 6, color: colors.textOnDark },
  done: { flex: 2 },
});
