import type { ReactNode } from 'react';
import { Platform, StyleSheet, View, type TextStyle } from 'react-native';

import { Body, Heading } from '../components/AppText';
import { colors } from '../theme/theme';
import type { GameLayoutSizes } from './useGameLayout';

type GameMessageProps = {
  layout: GameLayoutSizes;
  title: string;
  text?: string;
  /** Shows the title in yellow, at the end of a level or a picture. */
  isCheer?: boolean;
  /** Above the title, such as Stars. */
  children?: ReactNode;
};

/** What the child should do now, or how it went. */
export function GameMessage({ layout, title, text, isCheer, children }: GameMessageProps) {
  const { isWide, titleSize, textSize, message } = layout;
  const textAlign = isWide ? 'left' : 'center';

  return (
    <View style={[{ gap: message.gap }, !isWide && styles.centered]}>
      {children}
      <Heading
        style={[
          evenLines,
          {
            textAlign,
            fontSize: titleSize,
            lineHeight: message.titleLine,
            color: isCheer ? colors.primary : colors.textOnDark,
          },
        ]}
      >
        {title}
      </Heading>
      {text !== undefined && (
        <Body
          weight="bold"
          style={[
            styles.text,
            evenLines,
            { textAlign, fontSize: textSize, lineHeight: message.textLine },
          ]}
        >
          {text}
        </Body>
      )}
    </View>
  );
}

// Keeps browsers from leaving one word alone on the last line.
const evenLines = Platform.OS === 'web' && ({ textWrap: 'balance' } as unknown as TextStyle);

const styles = StyleSheet.create({
  centered: { alignItems: 'center' },
  text: { color: colors.textOnDark },
});
