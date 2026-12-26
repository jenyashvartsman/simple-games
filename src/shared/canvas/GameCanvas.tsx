import {
  Canvas,
  PaintStyle,
  Picture,
  Skia,
  StrokeCap,
  type SkCanvas,
  type SkPicture,
} from '@shopify/react-native-skia';
import { useEffect, useEffectEvent, useImperativeHandle } from 'react';
import { StyleSheet } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import type { Brush } from './brush.types';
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

function createBrush(canvas: SkCanvas): Brush {
  const fill = Skia.Paint();
  fill.setAntiAlias(true);
  const line = Skia.Paint();
  line.setAntiAlias(true);
  line.setStyle(PaintStyle.Stroke);
  line.setStrokeCap(StrokeCap.Round);

  let opacity = 1;
  const pickColor = (paint: typeof fill, color: string) => {
    paint.setColor(Skia.Color(color));
    paint.setAlphaf(opacity);
    return paint;
  };

  return {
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
    paintAt: ({ x, y, scale = 1, opacity: groupOpacity = 1 }, paint) => {
      const outerOpacity = opacity;
      opacity *= groupOpacity;
      canvas.save();
      canvas.translate(x, y);
      canvas.scale(scale, scale);
      paint();
      canvas.restore();
      opacity = outerOpacity;
    },
  };
}

const styles = StyleSheet.create({
  canvas: { position: 'absolute' },
});
