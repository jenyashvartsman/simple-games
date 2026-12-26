import { Platform } from 'react-native';

/** Whether the child most likely plays with a finger. Only for choosing texts: a mouse may still be used. */
export const isTouchScreen = () =>
  Platform.OS !== 'web' || window.matchMedia('(pointer: coarse)').matches;
