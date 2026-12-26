import {
  Canvas,
  PaintStyle,
  Picture,
  Skia,
  StrokeCap,
  StrokeJoin,
  type SkCanvas,
  type SkPath,
  type SkPicture,
} from '@shopify/react-native-skia';
import { useEffect, useEffectEvent, useImperativeHandle } from 'react';
import { StyleSheet } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import type { Brush, Stamp } from './brush.types';
import type { GameCanvasProps } from './gameCanvas.types';

/** The canvas on Android and iPhone. `GameCanvas.web.tsx` is the one in browsers. */
export function GameCanvas({ ref, width, height, onPaint }: GameCanvasProps) {
  const picture = useSharedValue<SkPicture>(emptyPicture);

  const repaint = () => {
    picture.set(
      recordPicture(width, height, (canvas) => {
        onPaint(createBrush(canvas));
      }),
    );
  };
  useImperativeHandle(ref, () => ({ repaint }));

  // What it paints may have changed with every render.
  const repaintAfterRender = useEffectEvent(repaint);
  useEffect(() => repaintAfterRender());

  return (
    <Canvas style={[styles.canvas, { width, height }]}>
      <Picture picture={picture} />
    </Canvas>
  );
}

function recordPicture(width: number, height: number, paint: (canvas: SkCanvas) => void) {
  const recorder = Skia.PictureRecorder();
  paint(recorder.beginRecording(Skia.XYWHRect(0, 0, width, height)));
  return recorder.finishRecordingAsPicture();
}

const emptyPicture = recordPicture(1, 1, () => {});

const paths = new Map<string, SkPath | null>();

/** Reading a path takes time, so each is read once. */
function findPath(path: string): SkPath | null {
  const known = paths.get(path);
  if (known !== undefined) return known;
  const read = Skia.Path.MakeFromSVGString(path);
  paths.set(path, read);
  return read;
}

const stampPictures = new WeakMap<Stamp, SkPicture>();

/** Every call to Skia takes time, and a recorded picture needs only one. */
function findStampPicture(stamp: Stamp): SkPicture {
  const known = stampPictures.get(stamp);
  if (known) return known;
  const picture = recordPicture(stamp.width, stamp.height, (canvas) => {
    stamp.paint(createBrush(canvas));
  });
  stampPictures.set(stamp, picture);
  return picture;
}

function createBrush(canvas: SkCanvas): Brush {
  const fill = Skia.Paint();
  fill.setAntiAlias(true);
  const line = Skia.Paint();
  line.setAntiAlias(true);
  line.setStyle(PaintStyle.Stroke);
  line.setStrokeCap(StrokeCap.Round);
  line.setStrokeJoin(StrokeJoin.Round);

  let opacity = 1;
  const pickColor = (paint: typeof fill, color: string) => {
    paint.setColor(Skia.Color(color));
    paint.setAlphaf(opacity);
    return paint;
  };

  const brush: Brush = {
    fillBox: ({ left, top, width, height }, cornerRadius, color) => {
      // Browsers make corners that are too large fit in the same way.
      const radius = Math.min(cornerRadius, width / 2, height / 2);
      const box = Skia.RRectXY(Skia.XYWHRect(left, top, width, height), radius, radius);
      canvas.drawRRect(box, pickColor(fill, color));
    },
    fillCircle: ({ x, y }, radius, color) => {
      canvas.drawCircle(x, y, radius, pickColor(fill, color));
    },
    drawCurve: ({ from, toward, to }, lineWidth, color) => {
      line.setStrokeWidth(lineWidth);
      const path = Skia.PathBuilder.Make()
        .moveTo(from.x, from.y)
        .quadTo(toward.x, toward.y, to.x, to.y)
        .build();
      canvas.drawPath(path, pickColor(line, color));
    },
    fillPath: (path, color) => {
      const shape = findPath(path);
      if (shape) canvas.drawPath(shape, pickColor(fill, color));
    },
    drawPath: (path, lineWidth, color) => {
      const shape = findPath(path);
      if (!shape) return;
      line.setStrokeWidth(lineWidth);
      canvas.drawPath(shape, pickColor(line, color));
    },
    paintStamp: (stamp) => {
      // A recorded picture cannot be faded.
      if (opacity < 1) stamp.paint(brush);
      else canvas.drawPicture(findStampPicture(stamp));
    },
    paintAt: ({ x, y, scale = 1, turn = 0, opacity: groupOpacity = 1 }, paint) => {
      const outerOpacity = opacity;
      opacity *= groupOpacity;
      canvas.save();
      canvas.translate(x, y);
      if (turn !== 0) canvas.rotate(turn, 0, 0);
      canvas.scale(scale, scale);
      paint();
      canvas.restore();
      opacity = outerOpacity;
    },
  };
  return brush;
}

const styles = StyleSheet.create({
  canvas: { position: 'absolute' },
});
