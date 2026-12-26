import { StyleSheet, View } from 'react-native';

import { Body, Heading } from '@/shared/components/AppText';
import { evenLines } from '@/shared/components/evenLines';
import { colors } from '@/shared/theme/theme';

import { hanoiTowerText } from '../hanoiTowerText';
import type { MessageText } from './useHanoiTowerLayout';

type PlayingMessageProps = {
  /** Such as "Drag the top ring to another peg.". */
  message: string;
  text: MessageText;
};

/** What to do. It is above the Stand, or at the top of a wide one. */
export function PlayingMessage({ message, text }: PlayingMessageProps) {
  const { titleSize, titleLine, gap, textSize, textLine, height } = text;
  return (
    <View accessibilityLiveRegion="polite" style={[styles.message, { gap, minHeight: height }]}>
      <Heading style={[styles.line, evenLines, { fontSize: titleSize, lineHeight: titleLine }]}>
        {hanoiTowerText.play.title}
      </Heading>
      <Body
        weight="bold"
        style={[styles.line, evenLines, { fontSize: textSize, lineHeight: textLine }]}
      >
        {message}
      </Body>
    </View>
  );
}

const styles = StyleSheet.create({
  message: { justifyContent: 'center' },
  line: { textAlign: 'center', color: colors.textOnDark },
});
