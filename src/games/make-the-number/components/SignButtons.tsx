import type { ComponentRef } from 'react';
import { StyleSheet, View } from 'react-native';

import type { Sign } from '../logic/puzzle.types';
import { makeTheNumberText } from '../makeTheNumberText';
import { SignButton } from './SignButton';
import type { MakeTheNumberLayout } from './useMakeTheNumberLayout';

type SignButtonsProps = {
  signs: readonly Sign[];
  signsLayout: MakeTheNumberLayout['signs'];
  onSignButton: (sign: Sign, button: ComponentRef<typeof View> | null) => void;
  onPlace: (sign: Sign) => void;
};

/** The Signs to pick from. Each can be used many times, so they always stay. */
export function SignButtons({ signs, signsLayout, onSignButton, onPlace }: SignButtonsProps) {
  const { signs: groupLabel, sign: signLabel } = makeTheNumberText.play;

  return (
    <View role="group" aria-label={groupLabel} style={styles.row}>
      {signs.map((sign) => (
        <SignButton
          key={sign}
          ref={(button) => onSignButton(sign, button)}
          sign={sign}
          label={signLabel(sign)}
          {...signsLayout}
          onPress={() => onPlace(sign)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center' },
});
