import type { ReactNode } from 'react';
import { G } from 'react-native-svg';

import { sheetSize } from '../logic/sheet';

/** Shows shapes of the left half on the right half. For use inside an Svg. */
export function Mirrored({ children }: { children: ReactNode }) {
  return <G transform={`translate(${sheetSize} 0) scale(-1 1)`}>{children}</G>;
}
