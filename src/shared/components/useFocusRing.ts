import { useState } from 'react';
import { Platform, type FocusEvent, type ViewStyle } from 'react-native';

import { colors } from '../theme/theme';

const focusRingWidth = 4;

function isKeyboardFocus(event: FocusEvent): boolean {
  if (Platform.OS !== 'web') return true;
  return (event.target as unknown as Element).matches(':focus-visible');
}

/**
 * A focus ring for keyboard users. Clicking or tapping does not show it.
 * Set `onDark` for controls on a dark background, such as the Game screen.
 */
export function useFocusRing(onDark = false) {
  const [isRingVisible, setIsRingVisible] = useState(false);

  const focusRingStyle: ViewStyle = {
    outlineStyle: 'solid',
    outlineColor: onDark ? colors.about : colors.ink,
    outlineWidth: isRingVisible ? focusRingWidth : 0,
    outlineOffset: isRingVisible ? focusRingWidth : 0,
  };

  return {
    isRingVisible,
    focusRingStyle,
    focusHandlers: {
      onFocus: (event: FocusEvent) => setIsRingVisible(isKeyboardFocus(event)),
      onBlur: () => setIsRingVisible(false),
    },
  };
}
