import { Platform, type TextStyle } from 'react-native';

/** Keeps browsers from leaving one word alone on the last line of a text. */
export const evenLines = Platform.OS === 'web' && ({ textWrap: 'balance' } as unknown as TextStyle);
