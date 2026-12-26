import { useEffect, useEffectEvent, useImperativeHandle, useRef } from 'react';

import type { Brush } from './brush.types';
import type { GameCanvasProps } from './gameCanvas.types';

/** The browser's own canvas. It keeps Skia, which is several MB, out of the web version. */
export function GameCanvas({ ref, width, height, onPaint }: GameCanvasProps) {
  const canvas = useRef<HTMLCanvasElement>(null);

  const repaint = () => {
    const context = canvas.current?.getContext('2d');
    if (!context) return;
    fitToScreen(context, width, height);
    context.clearRect(0, 0, width, height);
    onPaint(createBrush(context));
  };
  useImperativeHandle(ref, () => ({ repaint }));

  // What it paints may have changed with every render.
  const repaintAfterRender = useEffectEvent(repaint);
  useEffect(() => repaintAfterRender());

  return <canvas ref={canvas} aria-hidden style={{ position: 'absolute', width, height }} />;
}

/** Gives the canvas as many dots as the screen has, so that it is sharp. */
function fitToScreen(context: CanvasRenderingContext2D, width: number, height: number) {
  const { canvas } = context;
  const density = window.devicePixelRatio || 1;
  const dotsAcross = Math.round(width * density);
  const dotsDown = Math.round(height * density);
  // Setting a size empties the canvas and takes time, so only when it changes.
  if (canvas.width !== dotsAcross) canvas.width = dotsAcross;
  if (canvas.height !== dotsDown) canvas.height = dotsDown;
  context.setTransform(density, 0, 0, density, 0, 0);
}

function createBrush(context: CanvasRenderingContext2D): Brush {
  return {
    fillBox: ({ left, top, width, height }, cornerRadius, color) => {
      context.fillStyle = color;
      context.beginPath();
      context.roundRect(left, top, width, height, cornerRadius);
      context.fill();
    },
    fillCircle: ({ x, y }, radius, color) => {
      context.fillStyle = color;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    },
    drawCurve: ({ from, toward, to }, lineWidth, color) => {
      context.strokeStyle = color;
      context.lineWidth = lineWidth;
      context.lineCap = 'round';
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.quadraticCurveTo(toward.x, toward.y, to.x, to.y);
      context.stroke();
    },
    paintAt: ({ x, y, scale = 1, opacity = 1 }, paint) => {
      context.save();
      context.translate(x, y);
      context.scale(scale, scale);
      context.globalAlpha *= opacity;
      paint();
      context.restore();
    },
  };
}
