import { StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { PanelButton } from '@/shared/components/PanelButton';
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
      <PanelButton
        label={startOver}
        backgroundColor={colors.board}
        minHeight={60}
        onPress={onStartOver}
      />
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
});
