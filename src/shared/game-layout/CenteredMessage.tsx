import { StyleSheet } from 'react-native';

import { Body, Heading } from '../components/AppText';
import { evenLines } from '../components/evenLines';
import { colors } from '../theme/theme';

type CenteredMessageProps = {
  text: string;
  fontSize: number;
  lineHeight: number;
  /** Room for the longest message, so that nothing moves when it changes. */
  minHeight?: number;
  /** A large yellow title, at the end of a level or one of its rounds. */
  isCheer?: boolean;
};

/** One line that says what to do or how it went, for games with a single column. */
export function CenteredMessage({ text, isCheer, ...size }: CenteredMessageProps) {
  if (isCheer) return <Heading style={[styles.text, styles.cheer, size]}>{text}</Heading>;
  return (
    <Body weight="bold" style={[styles.text, evenLines, size]}>
      {text}
    </Body>
  );
}

const styles = StyleSheet.create({
  text: { textAlign: 'center', color: colors.textOnDark },
  cheer: { color: colors.primary },
});
