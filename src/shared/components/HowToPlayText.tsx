import { StyleSheet } from 'react-native';

import { useWideLayout } from '../theme/useWideLayout';
import { Body } from './AppText';

type HowToPlayTextProps = { text: string };

/** How to play on Game Details, for games whose picture already shows the rest. */
export function HowToPlayText({ text }: HowToPlayTextProps) {
  const isWide = useWideLayout();
  return <Body style={isWide ? styles.textWide : styles.text}>{text}</Body>;
}

const styles = StyleSheet.create({
  text: { fontSize: 19, lineHeight: 27 },
  textWide: { fontSize: 22, lineHeight: 31 },
});
