import { StyleSheet, View } from 'react-native';

import { Body } from '@/shared/components/AppText';

import type { Sign } from '../logic/puzzle.types';
import { makeTheNumberColors } from '../makeTheNumberColors';

/** What a Sign looks like. */
export function SignFace({ sign, size }: { sign: Sign; size: number }) {
  return (
    <View style={[styles.circle, { width: size, height: size }]}>
      <Body
        weight="heavy"
        allowFontScaling={false}
        style={[styles.sign, { fontSize: size * 0.66, lineHeight: size }]}
      >
        {sign}
      </Body>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: makeTheNumberColors.sign,
  },
  sign: { userSelect: 'none' },
});
