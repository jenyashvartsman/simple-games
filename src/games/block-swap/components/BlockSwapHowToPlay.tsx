import { StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { blockColors, colors, spaceUnit } from '@/shared/theme/theme';
import { useWideLayout } from '@/shared/theme/useWideLayout';

import { blockSwapText } from '../blockSwapText';

const exampleColors = blockColors.slice(0, 3);

export function BlockSwapHowToPlay() {
  const isWide = useWideLayout();
  const { instructions, rows, or, columns } = blockSwapText.howToPlay;

  return (
    <View style={isWide ? styles.howToPlayWide : styles.howToPlay}>
      <Body style={isWide ? styles.instructionsWide : styles.instructions}>{instructions}</Body>
      <View style={[styles.examples, isWide && styles.examplesWide]}>
        <SolvedExample label={rows} linedUpIn="rows" />
        <Body weight="bold">{or}</Body>
        <SolvedExample label={columns} linedUpIn="columns" />
      </View>
    </View>
  );
}

type SolvedExampleProps = { label: string; linedUpIn: 'rows' | 'columns' };

/** A small solved board. The label says the same to screen readers, so the board is hidden. */
function SolvedExample({ label, linedUpIn }: SolvedExampleProps) {
  const isWide = useWideLayout();
  const blockSize = isWide ? 18 : 13;

  return (
    <View style={[styles.example, isWide && styles.exampleWide]}>
      <View
        aria-hidden
        style={[styles.board, { flexDirection: linedUpIn === 'rows' ? 'column' : 'row' }]}
      >
        {exampleColors.map(({ name, face }) => (
          <View
            key={name}
            style={[styles.line, { flexDirection: linedUpIn === 'rows' ? 'row' : 'column' }]}
          >
            {exampleColors.map((_, position) => (
              <View
                key={position}
                style={[
                  styles.block,
                  { width: blockSize, height: blockSize, backgroundColor: face },
                ]}
              />
            ))}
          </View>
        ))}
      </View>
      <Heading
        accessibilityRole="none"
        weight="bold"
        style={isWide ? styles.labelWide : styles.label}
      >
        {label}
      </Heading>
    </View>
  );
}

const styles = StyleSheet.create({
  howToPlay: { gap: spaceUnit * 5 },
  howToPlayWide: { gap: 30 },
  instructions: { fontSize: 19, lineHeight: 27 },
  instructionsWide: { fontSize: 22, lineHeight: 31 },
  examples: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    rowGap: 14,
    columnGap: spaceUnit * 3,
  },
  examplesWide: { columnGap: spaceUnit * 6 },
  example: { flexDirection: 'row', alignItems: 'center', gap: spaceUnit * 2 },
  exampleWide: { gap: spaceUnit * 3 },
  board: {
    gap: spaceUnit,
    padding: spaceUnit * 2,
    borderRadius: 14,
    backgroundColor: colors.ink,
  },
  line: { gap: spaceUnit },
  block: { borderRadius: 6 },
  label: { fontSize: 20 },
  labelWide: { fontSize: 22 },
});
