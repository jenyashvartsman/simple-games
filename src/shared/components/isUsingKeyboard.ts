import { Platform } from 'react-native';

/** True on the web while the button in focus was reached by keyboard. */
export const isUsingKeyboard = () =>
  Platform.OS === 'web' && document.activeElement?.matches(':focus-visible') === true;
