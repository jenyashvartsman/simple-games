import type { Ball } from './board.types';

/** Sends the Ball up at an angle: 0 is straight up, and more than 0 is to the right. */
export function aimBall({ x, y }: { x: number; y: number }, angle: number, speed: number): Ball {
  return { x, y, speedX: speed * Math.sin(angle), speedY: -speed * Math.cos(angle) };
}
