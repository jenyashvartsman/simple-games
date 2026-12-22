import { useWindowDimensions } from 'react-native';

import { layout } from './theme';

/** True when the window has room for the side-by-side layout. */
export function useWideLayout(): boolean {
  const { width } = useWindowDimensions();
  return width >= layout.sideBySideMinWidth;
}
