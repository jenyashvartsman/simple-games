import type { ComponentRef, Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useFocusRing } from '@/shared/components/useFocusRing';
import { useShake } from '@/shared/motion/useShake';

import { isAnswerFull } from '../logic/isAnswerFull';
import type { Puzzle } from '../logic/puzzle.types';
import { makeTheNumberColors } from '../makeTheNumberColors';
import { makeTheNumberText } from '../makeTheNumberText';
import { NumberTile } from './NumberTile';
import { SignButton } from './SignButton';
import type { MakeTheNumberLayout } from './useMakeTheNumberLayout';

type AnswerRowProps = {
  ref: Ref<ComponentRef<typeof View>>;
  puzzle: Puzzle;
  isSolved: boolean;
  isWrong: boolean;
  answerLayout: MakeTheNumberLayout['answer'];
  onTakeBackNumber: (numberIndex: number) => void;
  onTakeBackSign: (signIndex: number) => void;
};

/** The child's Answer, in one or two lines. It shakes when it is full but wrong. */
export function AnswerRow({
  ref,
  puzzle,
  isSolved,
  isWrong,
  answerLayout,
  onTakeBackNumber,
  onTakeBackSign,
}: AnswerRowProps) {
  const { answer, signs: signsToPick } = puzzle;
  const { numbersPerRow, tileSize, signSize, gap, rowGap } = answerLayout;
  const text = makeTheNumberText.play;
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  const shakeStyle = useShake(isWrong, answer);

  const cellMargin = { marginHorizontal: gap / 2 };
  const numberPlace = (numberIndex: number) => {
    const number = answer.numbers[numberIndex];
    if (number === null) {
      return (
        <View
          style={[
            styles.emptyPlace,
            cellMargin,
            {
              width: tileSize,
              height: tileSize,
              marginVertical: rowGap / 2,
              borderRadius: tileSize * 0.22,
            },
          ]}
        />
      );
    }
    return (
      <NumberTile
        number={number}
        label={text.takeBackNumber(number)}
        isSolved={isSolved}
        tileSize={tileSize}
        gap={gap}
        rowGap={rowGap}
        onPress={() => onTakeBackNumber(numberIndex)}
      />
    );
  };
  const signPlace = (signIndex: number) => {
    const sign = answer.signs[signIndex];
    if (sign === null) {
      return (
        <View
          style={[
            styles.emptyPlace,
            cellMargin,
            { width: signSize, height: signSize, borderRadius: signSize / 2 },
          ]}
        />
      );
    }
    const canTakeBack = !isSolved && signsToPick.length > 1;
    return (
      <SignButton
        sign={sign}
        label={canTakeBack ? text.takeBackSign(sign) : text.sign(sign)}
        size={signSize}
        gap={gap}
        tapHeight={tileSize}
        onPress={canTakeBack ? () => onTakeBackSign(signIndex) : undefined}
      />
    );
  };

  // Every Number but the first comes with the Sign before it, also at the start of a line.
  const lines = Array.from(
    { length: Math.ceil(answer.numbers.length / numbersPerRow) },
    (_, line) =>
      answer.numbers
        .map((_number, numberIndex) => numberIndex)
        .slice(line * numbersPerRow, (line + 1) * numbersPerRow),
  );

  return (
    <Animated.View style={shakeStyle}>
      <View
        ref={ref}
        // One element once solved, so phones read the Answer as a whole.
        accessible={isSolved}
        role={isSolved ? 'img' : 'group'}
        aria-label={isSolved && isAnswerFull(answer) ? text.solvedAnswer(answer) : text.yourAnswer}
        tabIndex={-1}
        // Only for the row itself: the Numbers and Signs inside it have their own ring.
        onFocus={(event) => event.target === event.currentTarget && focusHandlers.onFocus(event)}
        onBlur={focusHandlers.onBlur}
        style={[{ marginVertical: -rowGap / 2, borderRadius: tileSize * 0.22 }, focusRingStyle]}
      >
        {lines.map((line) => (
          <View key={line[0]} style={styles.line}>
            {line.map((numberIndex) => (
              <View key={numberIndex} style={styles.line}>
                {numberIndex > 0 && signPlace(numberIndex - 1)}
                {numberPlace(numberIndex)}
              </View>
            ))}
          </View>
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  line: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  emptyPlace: {
    borderWidth: 4,
    borderStyle: 'dashed',
    borderColor: makeTheNumberColors.placeOutline,
    backgroundColor: makeTheNumberColors.place,
  },
});
