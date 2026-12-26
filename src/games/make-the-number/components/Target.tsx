import { StyleSheet, View } from 'react-native';

import { Heading } from '@/shared/components/AppText';
import { colors } from '@/shared/theme/theme';

import { makeTheNumberText } from '../makeTheNumberText';
import type { MakeTheNumberLayout } from './useMakeTheNumberLayout';

type TargetProps = MakeTheNumberLayout['target'] & {
  target: number;
};

/** The big number to make. */
export function Target({ target, makeSize, fontSize, height }: TargetProps) {
  const { make } = makeTheNumberText.play;
  return (
    <View
      accessible
      role="heading"
      aria-label={`${make} ${target}`}
      style={[styles.row, { gap: Math.round(makeSize * 0.55) }]}
    >
      <Heading
        accessibilityRole="none"
        weight="bold"
        allowFontScaling={false}
        style={[styles.make, { fontSize: makeSize, lineHeight: Math.round(makeSize * 1.4) }]}
      >
        {make}
      </Heading>
      <Heading
        accessibilityRole="none"
        allowFontScaling={false}
        style={[styles.target, { fontSize, lineHeight: fontSize, height }]}
      >
        {target}
      </Heading>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  // Grandstander sits high in its line, so this centers it.
  make: { paddingTop: 6, color: colors.textOnDark },
  target: { color: colors.primary },
});
