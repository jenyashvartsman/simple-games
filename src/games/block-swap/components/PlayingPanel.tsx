import { Pressable, StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import { blockSwapText } from '../blockSwapText';

type PlayingPanelProps = {
  hint: string;
  onStartOver: () => void;
};

export function PlayingPanel({ hint, onStartOver }: PlayingPanelProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const { title, startOver } = blockSwapText.play;
  const titleSize = isWide ? fluidSize(34, 0.038, 52) : 29;

  return (
    <View style={[styles.panel, isWide && styles.panelWide]}>
      <Heading
        style={[
          styles.text,
          isWide && styles.textWide,
          { fontSize: titleSize, lineHeight: titleSize * 1.1 },
        ]}
      >
        {title}
      </Heading>
      <Body
        style={[styles.text, styles.hint, isWide && styles.textWide, isWide && styles.hintWide]}
      >
        {hint}
      </Body>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={startOver}
        onPress={onStartOver}
        {...focusHandlers}
        style={[styles.startOver, focusRingStyle]}
      >
        <Body weight="heavy" style={styles.startOverLabel}>
          {startOver}
        </Body>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { alignItems: 'center', gap: 18 },
  panelWide: { alignItems: 'flex-start', gap: spaceUnit * 6 },
  text: { color: colors.textOnDark, textAlign: 'center' },
  textWide: { textAlign: 'left' },
  hint: { fontSize: 19, lineHeight: 27 },
  hintWide: { fontSize: 22, lineHeight: 31 },
  startOver: {
    minHeight: 60,
    paddingHorizontal: spaceUnit * 7,
    borderRadius: 24,
    backgroundColor: colors.board,
    justifyContent: 'center',
  },
  startOverLabel: { fontSize: 19, color: colors.textOnDark },
});
