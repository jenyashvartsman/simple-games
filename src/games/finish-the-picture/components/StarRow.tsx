import { StyleSheet, View } from 'react-native';

import { StarIcon } from '@/shared/components/icons/StarIcon';
import { spaceUnit } from '@/shared/theme/theme';

import { finishThePictureColors } from '../finishThePictureColors';
import { finishThePictureText } from '../finishThePictureText';
import type { Stars } from '../logic/drawing.types';

type StarRowProps = { stars: Stars; starSize: number };

/** The Stars of a finished Picture, out of three. */
export function StarRow({ stars, starSize }: StarRowProps) {
  const { star, emptyStar } = finishThePictureColors;
  return (
    <View
      accessible
      role="img"
      aria-label={finishThePictureText.finished.stars(stars)}
      style={styles.stars}
    >
      {[1, 2, 3].map((place) => (
        <StarIcon key={place} size={starSize} color={place <= stars ? star : emptyStar} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  stars: { flexDirection: 'row', gap: spaceUnit * 2 },
});
