import { useRef, type ComponentRef, type ReactNode, type Ref } from 'react';
import {
  Platform,
  StyleSheet,
  View,
  type GestureResponderEvent,
  type ViewStyle,
} from 'react-native';
import Svg from 'react-native-svg';

import { findPaperViewBox, findSheetPlace, findSheetPoint, type Paper } from '@/shared/art/paper';
import { useFocusRing } from '@/shared/components/useFocusRing';

import { connectTheDotsColors } from '../connectTheDotsColors';
import { connectTheDotsText } from '../connectTheDotsText';
import type { HiddenPicture } from '../hidden-pictures/hiddenPicture.types';
import type { JoinedDots, Point } from '../logic/dot.types';
import { isOnDot } from '../logic/isOnDot';
import { FoundPicture } from './FoundPicture';
import { Glow } from './Glow';
import { JoinedLine } from './JoinedLine';
import { NumberedDots } from './NumberedDots';

const joinedLineWidth = 7;

type SheetProps = {
  ref?: Ref<ComponentRef<typeof View>>;
  hiddenPicture: HiddenPicture;
  joined: JoinedDots;
  /** Where the finger is while it draws. */
  finger: Point | null;
  /** Shows the picture in color, and stops joining. */
  isFound: boolean;
  /** Shows where the Next Dot is. */
  isGlowing: boolean;
  paper: Paper;
  /** The button on the Next Dot. */
  children: ReactNode;
  onTouch: (point: Point) => void;
  onMoveFinger: (point: Point) => void;
  onLiftFinger: () => void;
};

/** The paper with the Sheet in the middle of it, where the child taps and draws. */
export function Sheet({
  ref,
  hiddenPicture,
  joined: { joinedCount, wrongDot },
  finger,
  isFound,
  isGlowing,
  paper,
  children,
  onTouch,
  onMoveFinger,
  onLiftFinger,
}: SheetProps) {
  const { focusRingStyle, focusHandlers } = useFocusRing(true);
  /** The finger, pen or mouse that is drawing. Others are ignored. */
  const drawingTouch = useRef<{ id: string; startedOnDot: boolean } | null>(null);
  const { id, dots, lineColor } = hiddenPicture;

  const joinedDots = dots.slice(0, joinedCount);
  const line = finger ? [...joinedDots, [finger.x, finger.y] as const] : joinedDots;

  const startTouch = ({ nativeEvent }: GestureResponderEvent) => {
    // A palm resting between the Dots must not keep the finger from joining them.
    if (drawingTouch.current?.startedOnDot) return;
    const point = findSheetPoint(paper, nativeEvent);
    const startedOnDot = isOnDot(dots, point);
    if (drawingTouch.current && !startedOnDot) return;
    drawingTouch.current = { id: String(nativeEvent.identifier), startedOnDot };
    onTouch(point);
  };
  const keepDrawing = ({ nativeEvent }: GestureResponderEvent) => {
    const touch = nativeEvent.touches.find(
      ({ identifier }) => String(identifier) === drawingTouch.current?.id,
    );
    if (touch) onMoveFinger(findSheetPoint(paper, touch));
  };
  const stopDrawing = () => {
    drawingTouch.current = null;
    onLiftFinger();
  };
  const endTouch = ({ nativeEvent }: GestureResponderEvent) => {
    if (String(nativeEvent.identifier) === drawingTouch.current?.id) stopDrawing();
  };

  // While playing, screen readers find the button on the Next Dot instead of the Sheet.
  const foundLabel = isFound && {
    accessible: true,
    role: 'img' as const,
    'aria-label': connectTheDotsText.hiddenPictures[id],
  };

  return (
    <View
      ref={ref}
      {...foundLabel}
      tabIndex={-1}
      {...focusHandlers}
      onStartShouldSetResponder={() => !isFound}
      onResponderStart={startTouch}
      onResponderMove={keepDrawing}
      onResponderEnd={endTouch}
      onResponderRelease={stopDrawing}
      onResponderTerminate={stopDrawing}
      // Scrolling must not take over a line.
      onResponderTerminationRequest={() => false}
      style={[
        styles.paper,
        { width: paper.width, height: paper.height, borderRadius: paper.cornerRadius },
        Platform.OS === 'web' && (isFound ? webStyles.found : webStyles.playing),
        isFound && focusRingStyle,
      ]}
    >
      <View aria-hidden importantForAccessibility="no-hide-descendants" style={styles.drawing}>
        {!isFound && joinedCount > 0 && (
          <Svg width={paper.width} height={paper.height} viewBox={findPaperViewBox(paper)}>
            <JoinedLine points={line} width={joinedLineWidth} color={lineColor} />
          </Svg>
        )}
        <View style={findSheetPlace(paper)}>
          {isFound ? (
            <FoundPicture hiddenPicture={hiddenPicture} />
          ) : (
            <>
              {isGlowing && <Glow nextDot={dots[joinedCount]} sheetWidth={paper.sheetWidth} />}
              <NumberedDots
                dots={dots}
                joinedCount={joinedCount}
                wrongDot={wrongDot}
                lineColor={lineColor}
                sheetWidth={paper.sheetWidth}
              />
            </>
          )}
        </View>
      </View>
      <View style={[styles.buttonPlace, findSheetPlace(paper)]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  paper: { backgroundColor: connectTheDotsColors.sheet, overflow: 'hidden' },
  buttonPlace: { pointerEvents: 'none' },
  drawing: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
});

// Browsers would otherwise scroll or select text while the child draws.
const webStyles = {
  playing: { cursor: 'pointer', touchAction: 'none', userSelect: 'none' } as unknown as ViewStyle,
  found: { userSelect: 'none' } as ViewStyle,
};
