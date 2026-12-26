import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Body } from '@/shared/components/AppText';
import { PanelButton } from '@/shared/components/PanelButton';
import { colors, spaceUnit } from '@/shared/theme/theme';

import { makeTheNumberColors } from '../makeTheNumberColors';
import { makeTheNumberText } from '../makeTheNumberText';
import type { MakeTheNumberLayout } from './useMakeTheNumberLayout';

type PlayingPanelProps = {
  message: string;
  messageLayout: MakeTheNumberLayout['message'];
  /** False puts Hint next to the Signs, above the message, to save height. */
  isRoomy: boolean;
  gap: number;
  /** Missing when the Signs are already in the Answer. */
  signButtons?: ReactNode;
  onHint: () => void;
};

/** The Signs, a message and Hint. */
export function PlayingPanel({
  message,
  messageLayout,
  isRoomy,
  gap,
  signButtons,
  onHint,
}: PlayingPanelProps) {
  const { hint } = makeTheNumberText.play;

  const hintButton = (
    <PanelButton
      label={hint}
      backgroundColor={makeTheNumberColors.place}
      sidePadding={spaceUnit * (isRoomy ? 8 : 4)}
      onPress={onHint}
    />
  );
  const messageText = (
    <Body weight="bold" style={[styles.message, messageLayout]}>
      {message}
    </Body>
  );

  return (
    <View style={[styles.panel, { gap }]}>
      {isRoomy ? (
        <>
          {signButtons}
          {messageText}
          {hintButton}
        </>
      ) : (
        <>
          <View style={styles.signsAndHint}>
            {signButtons}
            {hintButton}
          </View>
          {messageText}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { alignItems: 'center' },
  signsAndHint: { flexDirection: 'row', alignItems: 'center', gap: spaceUnit },
  message: { color: colors.textOnDark, textAlign: 'center' },
});
