import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Body } from '@/shared/components/AppText';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors, layout, spaceUnit } from '@/shared/theme/theme';

import { makeTheNumberColors } from '../makeTheNumberColors';
import { makeTheNumberText } from '../makeTheNumberText';
import type { MakeTheNumberLayout } from './useMakeTheNumberLayout';

type PlayingPanelProps = {
  message: string;
  messageLayout: MakeTheNumberLayout['message'];
  /** False puts Hint next to the Signs, above the message, to save height. */
  isRoomy: boolean;
  gap: number;
  /** Missing when the Signs are already in the Answer. */
  signButtons?: ReactNode;
  onHint: () => void;
};

/** The Signs, a message and Hint. */
export function PlayingPanel({
  message,
  messageLayout,
  isRoomy,
  gap,
  signButtons,
  onHint,
}: PlayingPanelProps) {
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const { hint } = makeTheNumberText.play;

  const hintButton = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={hint}
      onPress={onHint}
      {...focusHandlers}
      style={[styles.hint, !isRoomy && styles.hintCompact, focusRingStyle]}
    >
      <Body weight="heavy" style={styles.hintLabel}>
        {hint}
      </Body>
    </Pressable>
  );
  const messageText = (
    <Body weight="bold" style={[styles.message, messageLayout]}>
      {message}
    </Body>
  );

  return (
    <View style={[styles.panel, { gap }]}>
      {isRoomy ? (
        <>
          {signButtons}
          {messageText}
          {hintButton}
        </>
      ) : (
        <>
          <View style={styles.signsAndHint}>
            {signButtons}
            {hintButton}
          </View>
          {messageText}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { alignItems: 'center' },
  signsAndHint: { flexDirection: 'row', alignItems: 'center', gap: spaceUnit },
  message: { color: colors.textOnDark, textAlign: 'center' },
  hint: {
    minHeight: layout.minTouchTarget,
    paddingHorizontal: spaceUnit * 8,
    borderRadius: 24,
    backgroundColor: makeTheNumberColors.place,
    justifyContent: 'center',
  },
  hintCompact: { paddingHorizontal: spaceUnit * 4 },
  hintLabel: { fontSize: 19, color: colors.textOnDark },
});
