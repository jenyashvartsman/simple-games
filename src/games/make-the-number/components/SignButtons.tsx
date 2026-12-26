import type { ComponentRef } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';

import type { DraggedPiece, Sign } from '../logic/puzzle.types';
import { makeTheNumberText } from '../makeTheNumberText';
import { SignButton } from './SignButton';
import type { MakeTheNumberLayout } from './useMakeTheNumberLayout';

type SignButtonsProps = {
  signs: readonly Sign[];
  signsLayout: MakeTheNumberLayout['signs'];
  onSignButton: (sign: Sign, button: ComponentRef<typeof View> | null) => void;
  onPlace: (sign: Sign) => void;
  onGrab: (piece: DraggedPiece, event: GestureResponderEvent) => boolean;
};

/** The Signs to pick from. Each can be used many times, so they always stay. */
export function SignButtons({
  signs,
  signsLayout,
  onSignButton,
  onPlace,
  onGrab,
}: SignButtonsProps) {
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
          onGrab={(event) => onGrab({ type: 'sign', sign, fromIndex: null }, event)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'center' },
});
