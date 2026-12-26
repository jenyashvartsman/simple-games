import type { ComponentRef } from 'react';
import type { View } from 'react-native';

import type { ScreenPoint } from './findClosest';

/** The middle of a view, on the screen. */
export function findCenter(view: ComponentRef<typeof View>): ScreenPoint {
  const { left, top, width, height } = view.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
}
