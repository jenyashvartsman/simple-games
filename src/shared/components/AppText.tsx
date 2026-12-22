import { Platform, StyleSheet, Text, type TextProps } from 'react-native';

import { colors, fonts } from '../theme/theme';

type AppTextProps = TextProps & {
  weight?: 'regular' | 'bold' | 'heavy';
};

// Without a fallback, browsers show a serif font if the app's fonts fail to load.
// Phones already fall back to the system font.
const withFallback = (fontFamily: string) =>
  Platform.OS === 'web' ? `${fontFamily}, system-ui, sans-serif` : fontFamily;

export function Heading({ weight = 'heavy', style, ...textProps }: AppTextProps) {
  return (
    <Text
      accessibilityRole="header"
      {...textProps}
      style={[styles.text, weight === 'heavy' ? styles.headingHeavy : styles.heading, style]}
    />
  );
}

export function Body({ weight = 'regular', style, ...textProps }: AppTextProps) {
  return <Text {...textProps} style={[styles.text, styles.bodySize, bodyWeights[weight], style]} />;
}

const styles = StyleSheet.create({
  text: { color: colors.ink },
  heading: { fontFamily: withFallback(fonts.heading) },
  headingHeavy: { fontFamily: withFallback(fonts.headingHeavy) },
  bodySize: { fontSize: 18 },
  body: { fontFamily: withFallback(fonts.body) },
  bodyBold: { fontFamily: withFallback(fonts.bodyBold) },
  bodyHeavy: { fontFamily: withFallback(fonts.bodyHeavy) },
});

const bodyWeights = {
  regular: styles.body,
  bold: styles.bodyBold,
  heavy: styles.bodyHeavy,
};
