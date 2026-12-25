import { Pressable, StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors, layout, spaceUnit } from '@/shared/theme/theme';

import { connectTheDotsColors } from '../connectTheDotsColors';
import { connectTheDotsText } from '../connectTheDotsText';
import type { ConnectTheDotsLayout } from './useConnectTheDotsLayout';

type PlayingPanelProps = {
  title: string;
  message: string;
  screen: ConnectTheDotsLayout;
  /** Missing where the Next Dot always glows. */
  onHint?: () => void;
};

export function PlayingPanel({ title, message, screen, onHint }: PlayingPanelProps) {
  const { isWide, isSideBySide, isRoomy, titleSize } = screen;
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const { hint } = connectTheDotsText.play;
  const textAlign = isSideBySide ? 'left' : 'center';

  return (
    <View
      style={[
        { gap: spaceUnit * (isRoomy ? 7 : 3) },
        isSideBySide ? styles.panelBeside : styles.panelBelow,
      ]}
    >
      <View style={{ gap: isRoomy ? 10 : 6 }}>
        <Heading
          style={[styles.title, { textAlign, fontSize: titleSize, lineHeight: titleSize * 1.05 }]}
        >
          {title}
        </Heading>
        <Body weight="bold" style={[styles.message, isWide && styles.messageWide, { textAlign }]}>
          {message}
        </Body>
      </View>
      {onHint && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={hint}
          onPress={onHint}
          {...focusHandlers}
          style={[styles.hint, focusRingStyle]}
        >
          <Body weight="heavy" style={styles.hintLabel}>
            {hint}
          </Body>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panelBelow: { alignItems: 'center' },
  panelBeside: { alignItems: 'flex-start' },
  title: { color: colors.textOnDark },
  message: { fontSize: 17, lineHeight: 24, color: colors.textOnDark },
  messageWide: { fontSize: 22, lineHeight: 31 },
  hint: {
    minHeight: layout.minTouchTarget,
    paddingHorizontal: spaceUnit * 8,
    borderRadius: 24,
    backgroundColor: connectTheDotsColors.hintButton,
    justifyContent: 'center',
  },
  hintLabel: { fontSize: 19, color: colors.textOnDark },
});
