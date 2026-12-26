import { StyleSheet, View } from 'react-native';

import { Heading } from '@/shared/components/AppText';
import { PanelButton } from '@/shared/components/PanelButton';
import { colors, spaceUnit } from '@/shared/theme/theme';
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
      <PanelButton
        label={startOver}
        backgroundColor={gardenMazeColors.startOverButton}
        onPress={onStartOver}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { alignItems: 'center', gap: spaceUnit * 6 },
  panelWide: { alignItems: 'flex-start' },
  title: { color: colors.textOnDark, textAlign: 'center' },
  titleWide: { textAlign: 'left' },
});
