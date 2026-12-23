import { StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { colors, spaceUnit } from '@/shared/theme/theme';

import { makeTheNumberText } from '../makeTheNumberText';
import type { MakeTheNumberLayout } from './useMakeTheNumberLayout';

type TargetProps = MakeTheNumberLayout['target'] & {
  target: number;
  /** True puts "Make" above the Target, false puts it in front. */
  isRoomy: boolean;
};

/** The big number to make. */
export function Target({ target, isRoomy, makeSize, fontSize, height }: TargetProps) {
  const { make } = makeTheNumberText.play;
  return (
    <View
      accessible
      role="heading"
      aria-label={`${make} ${target}`}
      style={isRoomy ? styles.above : styles.inFront}
    >
      <Body
        weight="heavy"
        allowFontScaling={false}
        style={[styles.make, { fontSize: makeSize, lineHeight: Math.round(makeSize * 1.4) }]}
      >
        {make}
      </Body>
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
  above: { alignItems: 'center', gap: 2 },
  inFront: { flexDirection: 'row', alignItems: 'center', gap: spaceUnit * 3 },
  make: { color: colors.textOnDark },
  target: { color: colors.primary },
});
