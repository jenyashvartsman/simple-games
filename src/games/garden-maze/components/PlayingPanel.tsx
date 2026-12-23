import { Pressable, StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { useFocusRing } from '@/shared/components/useFocusRing';
import { colors, layout, spaceUnit } from '@/shared/theme/theme';
import { useFluidSize } from '@/shared/theme/useFluidSize';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import { gardenMazeColors } from '../gardenMazeColors';
import { gardenMazeText } from '../gardenMazeText';

type PlayingPanelProps = {
  onStartOver: () => void;
};

export function PlayingPanel({ onStartOver }: PlayingPanelProps) {
  const isWide = useWideLayout();
  const fluidSize = useFluidSize();
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const { title, startOver } = gardenMazeText.play;
  const titleSize = isWide ? fluidSize(40, 0.046, 60) : 38;

  return (
    <View style={[styles.panel, isWide && styles.panelWide]}>
      <Heading
        style={[
          styles.title,
          isWide && styles.titleWide,
          { fontSize: titleSize, lineHeight: titleSize * 1.05 },
        ]}
      >
        {title}
      </Heading>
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
  panel: { alignItems: 'center', gap: spaceUnit * 6 },
  panelWide: { alignItems: 'flex-start' },
  title: { color: colors.textOnDark, textAlign: 'center' },
  titleWide: { textAlign: 'left' },
  startOver: {
    minHeight: layout.minTouchTarget,
    paddingHorizontal: spaceUnit * 7,
    borderRadius: 24,
    backgroundColor: gardenMazeColors.startOverButton,
    justifyContent: 'center',
  },
  startOverLabel: { fontSize: 19, color: colors.textOnDark },
});
