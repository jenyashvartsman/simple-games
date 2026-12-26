import { Platform, type ViewStyle } from 'react-native';

const styleOf = (cursor: string) =>
  Platform.OS === 'web'
    ? // Browsers would otherwise scroll or select text while the child drags.
      ({ cursor, touchAction: 'none', userSelect: 'none' } as unknown as ViewStyle)
    : undefined;

/** For what can be dragged. Web only. */
export const grabCursor = styleOf('grab');
/** The same while something is dragged. */
export const grabbingCursor = styleOf('grabbing');
