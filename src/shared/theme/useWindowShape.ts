import { useWindowDimensions } from 'react-native';

export type WindowShape = 'tall' | 'wide';

/** Wide when the window is wider than it is high. The Game screen is laid out for this shape. */
export function useWindowShape(): WindowShape {
  const { width, height } = useWindowDimensions();
  return width > height ? 'wide' : 'tall';
}
