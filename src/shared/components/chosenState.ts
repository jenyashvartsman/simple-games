import { Platform } from 'react-native';

/** Browsers announce a chosen button as "pressed"; phones announce it as "selected". */
export const chosenState = (isChosen: boolean) =>
  Platform.OS === 'web' ? { 'aria-pressed': isChosen } : { 'aria-selected': isChosen };
