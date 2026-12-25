import { useRef, type ComponentRef, type Ref } from 'react';
import {
  Platform,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type NativeTouchEvent,
  type ViewStyle,
} from 'react-native';
import Svg from 'react-native-svg';

import { sheetSize } from '@/shared/art/sheetSize';
import { useFocusRing } from '@/shared/components/useFocusRing';

import { finishThePictureColors } from '../finishThePictureColors';
import type { Guide } from '../finishThePictureLevels';
import { finishThePictureText } from '../finishThePictureText';
import type { Line, Point } from '../logic/drawing.types';
import { canStartLine } from '../logic/startLine';
import type { Picture } from '../pictures/picture.types';
import { DrawnLine } from './DrawnLine';
import { FinishedDetails } from './FinishedDetails';
import { HalfPicture } from './HalfPicture';
import { pencilCursor } from './pencilCursor';
import { WholePicture } from './WholePicture';

type SheetProps = {
  ref?: Ref<ComponentRef<typeof View>>;
  picture: Picture;
  guide: Guide;
  lines: readonly Line[];
  /** Colors in the whole Picture, and stops drawing. */
  isPictureFinished: boolean;
  width: number;
  cornerRadius: number;
  onStartLine: (point: Point) => void;
  onExtendLine: (point: Point) => void;
  onEndLine: () => void;
};

/** The paper with the Picture on it, where the child draws. */
export function Sheet({
  ref,
  picture,
  guide,
  lines,
  isPictureFinished,
  width,
  cornerRadius,
  onStartLine,
  onExtendLine,
  onEndLine,
}: SheetProps) {
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  /** The finger, pen or mouse that is drawing. Others, such as a palm, are ignored. */
  const drawingTouch = useRef<string | null>(null);

  const { halfPicture } = finishThePictureText.play;
  const { picture: finishedPicture } = finishThePictureText.finished;
  const pictureName = finishThePictureText.pictures[picture.id];
  const { shapes, lineColor, startDetails, sideDetails, middleDetails } = picture;

  const findPoint = ({ locationX, locationY }: NativeTouchEvent): Point => ({
    x: (locationX / width) * sheetSize,
    y: (locationY / width) * sheetSize,
  });

  const startDrawing = ({ nativeEvent }: GestureResponderEvent) => {
    if (drawingTouch.current !== null) return;
    const point = findPoint(nativeEvent);
    // A palm on the left half must not keep the finger from drawing.
    if (!canStartLine(point)) return;
    drawingTouch.current = String(nativeEvent.identifier);
    onStartLine(point);
  };
  const keepDrawing = ({ nativeEvent }: GestureResponderEvent) => {
    const touch = nativeEvent.touches.find(
      ({ identifier }) => String(identifier) === drawingTouch.current,
    );
    if (touch) onExtendLine(findPoint(touch));
  };
  const stopDrawing = () => {
    drawingTouch.current = null;
    onEndLine();
  };
  const liftFinger = ({ nativeEvent }: GestureResponderEvent) => {
    if (String(nativeEvent.identifier) === drawingTouch.current) stopDrawing();
  };

  return (
    <View
      ref={ref}
      accessible
      role="img"
      aria-label={isPictureFinished ? finishedPicture(pictureName) : halfPicture(pictureName)}
      tabIndex={-1}
      {...focusHandlers}
      onStartShouldSetResponder={() => !isPictureFinished}
      onResponderStart={startDrawing}
      onResponderMove={keepDrawing}
      onResponderEnd={liftFinger}
      onResponderRelease={stopDrawing}
      onResponderTerminate={stopDrawing}
      // Scrolling must not take over a Line.
      onResponderTerminationRequest={() => false}
      style={[
        styles.sheet,
        { width, height: width, borderRadius: cornerRadius },
        Platform.OS === 'web' && (isPictureFinished ? webStyles.finished : webStyles.drawing),
        focusRingStyle,
      ]}
    >
      <Svg
        aria-hidden
        width={width}
        height={width}
        viewBox={`0 0 ${sheetSize} ${sheetSize}`}
        style={styles.drawing}
      >
        {isPictureFinished ? (
          <WholePicture shapes={shapes} lineColor={lineColor} />
        ) : (
          <HalfPicture picture={picture} guide={guide} />
        )}
        {lines.map((line, index) => (
          <DrawnLine key={index} line={line} color={lineColor} />
        ))}
        {isPictureFinished && startDetails}
      </Svg>
      {isPictureFinished && (
        <FinishedDetails sideDetails={sideDetails} middleDetails={middleDetails} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: { backgroundColor: finishThePictureColors.sheet, overflow: 'hidden' },
  drawing: { pointerEvents: 'none' },
});

// Browsers would otherwise scroll or select text while the child draws.
const webStyles = {
  drawing: {
    cursor: pencilCursor,
    touchAction: 'none',
    userSelect: 'none',
  } as unknown as ViewStyle,
  finished: { userSelect: 'none' } as ViewStyle,
};
