import { StyleSheet, View } from 'react-native';

import { Body } from '@/shared/components/AppText';
import { PanelButton } from '@/shared/components/PanelButton';
import { colors, spaceUnit } from '@/shared/theme/theme';

import { wordMixColors } from '../wordMixColors';
import { wordMixText } from '../wordMixText';
import type { MessageLayout } from './useWordMixLayout';

type PlayingPanelProps = {
  isWrong: boolean;
  gap: number;
  message: MessageLayout;
  onHint: () => void;
};

export function PlayingPanel({ isWrong, gap, message, onHint }: PlayingPanelProps) {
  const { tapInOrder, notQuite, hint } = wordMixText.play;

  return (
    <View style={[styles.panel, { gap }]}>
      <Body weight="bold" style={[styles.message, message]}>
        {isWrong ? notQuite : tapInOrder}
      </Body>
      <PanelButton
        label={hint}
        backgroundColor={wordMixColors.place}
        sidePadding={spaceUnit * 8}
        onPress={onHint}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { alignItems: 'center' },
  message: { color: colors.textOnDark, textAlign: 'center' },
});
