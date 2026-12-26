import { useEffect, useEffectEvent } from 'react';

/** After a pause, such as a hidden tab, the game goes on where it was instead of jumping ahead. */
const longestFrame = 0.034;

/** Calls back before each frame of the screen while running, with the seconds since the last one. */
export function useFrames(isRunning: boolean, onFrame: (seconds: number) => void) {
  const showFrame = useEffectEvent(onFrame);

  useEffect(() => {
    if (!isRunning) return;
    let lastTime: number | null = null;
    let request = requestAnimationFrame(function next(time) {
      request = requestAnimationFrame(next);
      if (lastTime !== null) showFrame(Math.min(longestFrame, (time - lastTime) / 1000));
      lastTime = time;
    });
    return () => cancelAnimationFrame(request);
  }, [isRunning]);
}
