import { Pressable, StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors, layout, spaceUnit } from '@/shared/theme/theme';

import { hanoiTowerColors } from '../hanoiTowerColors';
import { hanoiTowerText } from '../hanoiTowerText';
import type { HanoiTowerLayout } from './useHanoiTowerLayout';

type PlayingPanelProps = {
  message: string;
  screen: HanoiTowerLayout;
  onHint: () => void;
  onStartOver: () => void;
};

export function PlayingPanel({ message, screen, onHint, onStartOver }: PlayingPanelProps) {
  const { isWide, isSideBySide, isRoomy, titleSize, titleGap } = screen;
  const { title, hint, startOver } = hanoiTowerText.play;
  const textAlign = isSideBySide ? 'left' : 'center';

  return (
    <View
      style={[
        { gap: spaceUnit * (isRoomy ? 7 : 3) },
        isSideBySide ? styles.panelBeside : styles.panelBelow,
      ]}
    >
      <View style={{ gap: titleGap }}>
        <Heading
          style={[styles.title, { textAlign, fontSize: titleSize, lineHeight: titleSize * 1.05 }]}
        >
          {title}
        </Heading>
        <Body weight="bold" style={[styles.message, isWide && styles.messageWide, { textAlign }]}>
          {message}
        </Body>
      </View>
      <View style={styles.buttons}>
        <PanelButton label={hint} onPress={onHint} />
        <PanelButton label={startOver} onPress={onStartOver} />
      </View>
    </View>
  );
}

function PanelButton({ label, onPress }: { label: string; onPress: () => void }) {
  const { focusRingStyle, focusHandlers } = useFocusRing(true);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      {...focusHandlers}
      style={[styles.button, focusRingStyle]}
    >
      <Body weight="heavy" style={styles.buttonLabel}>
        {label}
      </Body>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  panelBelow: { alignItems: 'center' },
  panelBeside: { alignItems: 'flex-start' },
  title: { color: colors.textOnDark },
  message: { fontSize: 17, lineHeight: 24, color: colors.textOnDark },
  messageWide: { fontSize: 22, lineHeight: 31 },
  buttons: { flexDirection: 'row', gap: spaceUnit * 3 },
  button: {
    minHeight: layout.minTouchTarget,
    paddingHorizontal: spaceUnit * 7,
    borderRadius: 24,
    backgroundColor: hanoiTowerColors.stand,
    justifyContent: 'center',
  },
  buttonLabel: { fontSize: 19, color: colors.textOnDark },
});
