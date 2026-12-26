import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import type { ScreenPoint } from './findClosest';

type DraggedItemProps = {
  /** Where its middle is, in the area with `dragArea`. */
  center: ScreenPoint;
  size: number;
  borderRadius: number;
  children: ReactNode;
};

/** What the finger drags, in front of everything. Put it last in the area with `dragArea`. */
export function DraggedItem({ center, size, borderRadius, children }: DraggedItemProps) {
  return (
    <View
      aria-hidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.item,
        {
          width: size,
          height: size,
          borderRadius,
          transform: [{ translateX: center.x - size / 2 }, { translateY: center.y - size / 2 }],
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1,
    pointerEvents: 'none',
    boxShadow: '0 10px 18px rgba(0, 0, 0, 0.4)',
  },
});
