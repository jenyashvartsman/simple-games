import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { sheetSize } from '@/shared/art/sheetSize';
import { Body } from '@/shared/components/AppText';

import { connectTheDotsColors } from '../connectTheDotsColors';
import type { Dot } from '../logic/dot.types';

const dotRadius = 6;
/** On the Sheet. The box is wide enough for two digits. */
const numberSize = 16;
const numberBoxWidth = 40;

type NumberedDotsProps = {
  dots: readonly Dot[];
  joinedCount: number;
  wrongDot: number | null;
  /** Color of the joined Dots. */
  lineColor: string;
  sheetWidth: number;
};

/** Every Dot with its Number next to it. */
export const NumberedDots = memo(function NumberedDots({
  dots,
  joinedCount,
  wrongDot,
  lineColor,
  sheetWidth,
}: NumberedDotsProps) {
  const scale = sheetWidth / sheetSize;

  const findNumberColor = (position: number) => {
    if (position === wrongDot) return connectTheDotsColors.wrongNumber;
    return position < joinedCount ? connectTheDotsColors.joinedNumber : connectTheDotsColors.number;
  };

  return (
    <View style={StyleSheet.absoluteFill}>
      <Svg width={sheetWidth} height={sheetWidth} viewBox={`0 0 ${sheetSize} ${sheetSize}`}>
        {dots.map(([x, y], position) => (
          <Circle
            key={position}
            cx={x}
            cy={y}
            r={dotRadius}
            fill={position < joinedCount ? lineColor : connectTheDotsColors.dot}
          />
        ))}
      </Svg>
      {dots.map(([, , numberX, numberY], position) => (
        <Body
          key={position}
          weight="heavy"
          allowFontScaling={false}
          style={[
            styles.number,
            {
              left: (numberX - numberBoxWidth / 2) * scale,
              top: (numberY - numberSize / 2) * scale,
              width: numberBoxWidth * scale,
              fontSize: numberSize * scale,
              lineHeight: numberSize * scale,
              color: findNumberColor(position),
            },
          ]}
        >
          {position + 1}
        </Body>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  number: { position: 'absolute', textAlign: 'center' },
});
