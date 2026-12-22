import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Heading } from '@/shared/components/AppText';
import { useGameMotion } from '@/shared/motion/useGameMotion';
import { spaceUnit } from '@/shared/theme/theme';

type PlaceholderScreenProps = {
  title?: string;
  backgroundColor: string;
  children?: ReactNode;
};

/** Stands in for the real screens until Task 002 replaces it. */
export function PlaceholderScreen({ title, backgroundColor, children }: PlaceholderScreenProps) {
  const { enter } = useGameMotion();
  const opacity = useSharedValue(enter === 0 ? 1 : 0);

  useEffect(() => {
    opacity.set(withTiming(1, { duration: enter }));
  }, [enter, opacity]);

  const fadeInStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor }]}>
      <Animated.View style={[styles.content, fadeInStyle]}>
        {title && <Heading style={styles.title}>{title}</Heading>}
        {children}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: spaceUnit * 4, gap: spaceUnit * 6 },
  title: { fontSize: 42 },
});
