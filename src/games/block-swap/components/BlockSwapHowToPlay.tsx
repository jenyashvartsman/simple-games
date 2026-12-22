import { StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { spaceUnit } from '@/shared/theme/theme';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import { blockSwapText } from '../blockSwapText';

/** Text only for now. Task 003 adds the rows and columns example boards. */
export function BlockSwapHowToPlay() {
  const isWide = useWideLayout();
  const { instructions, rows, or, columns } = blockSwapText.howToPlay;
  const labelStyle = isWide ? styles.labelWide : styles.label;

  return (
    <View style={isWide ? styles.howToPlayWide : styles.howToPlay}>
      <Body style={isWide ? styles.instructionsWide : styles.instructions}>{instructions}</Body>
      <View style={styles.examples}>
        <Heading accessibilityRole="none" weight="bold" style={labelStyle}>
          {rows}
        </Heading>
        <Body weight="bold">{or}</Body>
        <Heading accessibilityRole="none" weight="bold" style={labelStyle}>
          {columns}
        </Heading>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  howToPlay: { gap: spaceUnit * 5 },
  howToPlayWide: { gap: 30 },
  instructions: { fontSize: 19, lineHeight: 27 },
  instructionsWide: { fontSize: 22, lineHeight: 31 },
  examples: { flexDirection: 'row', alignItems: 'center', gap: spaceUnit * 3 },
  label: { fontSize: 20 },
  labelWide: { fontSize: 22 },
});
