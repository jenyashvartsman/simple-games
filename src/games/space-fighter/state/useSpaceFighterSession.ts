import { useEffect, useEffectEvent, useReducer, useRef } from 'react';

import type { WindowShape } from '@/shared/theme/useWindowShape';

import type { Result } from '../../game.types';
import { buildSky } from '../logic/buildSky';
import { findAliensLeft } from '../logic/findAliensLeft';
import { moveSky } from '../logic/moveSky';
import { pickWaves } from '../logic/pickWaves';
import { resizeSky } from '../logic/resizeSky';
import { fullLife, type Sky } from '../logic/sky.types';
import { startWave } from '../logic/startWave';
import { steerShip } from '../logic/steerShip';
import type { SpaceFighterLevel } from '../spaceFighterLevels';
import type { Wave } from '../waves/wave.types';
import { isLastWave, spaceFighterReducer } from './spaceFighterReducer';

/** Only says that the level is finished: Space Fighter measures nothing. */
const finishedResult: Result = 1;

/** One Play Session of Space Fighter: random Waves of the level. */
export function useSpaceFighterSession(
  { waves: levelWaves, rules }: SpaceFighterLevel,
  currentWindow: WindowShape,
  onFinish: (result: Result) => void,
) {
  const makeSky = (wave: Wave, windowShape: WindowShape) =>
    buildSky(wave, windowShape, rules[windowShape]);

  // It changes on every frame, so it is painted directly, without rendering any component.
  const sky = useRef<Sky>(null);
  const [session, dispatch] = useReducer(spaceFighterReducer, levelWaves, (all) => {
    const waves = pickWaves(all);
    return {
      waves,
      waveIndex: 0,
      windowShape: currentWindow,
      stage: 'waiting' as const,
      aliensLeft: findAliensLeft(makeSky(waves[0], currentWindow)).length,
      bumps: 0,
      lifeLeft: fullLife,
    };
  });
  const { waves, waveIndex, stage } = session;
  const isFinished = stage === 'cleared' && isLastWave(session);

  const finish = useEffectEvent(() => onFinish(finishedResult));
  // Runs once per Play Session: Play again starts with new Waves.
  useEffect(() => {
    if (isFinished) finish();
  }, [isFinished]);

  const getSky = () => (sky.current ??= makeSky(waves[waveIndex], session.windowShape));

  const openWave = (index: number, newWaves = waves) => {
    const { width } = getSky();
    const newSky = makeSky(newWaves[index], currentWindow);
    // On a turned window the width changes too, after the next render.
    sky.current = currentWindow === session.windowShape ? resizeSky(newSky, width) : newSky;
    const aliensLeft = findAliensLeft(newSky).length;
    dispatch({
      type: 'openWave',
      waves: newWaves,
      waveIndex: index,
      windowShape: currentWindow,
      aliensLeft,
    });
  };

  return {
    ...session,
    isFinished,
    /** The Sky as it is now. Only for painting and touching it, never for rendering. */
    getSky,
    fitSky: (width: number) => {
      sky.current = resizeSky(getSky(), width);
    },
    steerShipTo: (x: number) => {
      sky.current = steerShip(getSky(), x);
    },
    startWave: () => {
      if (stage !== 'waiting') return;
      sky.current = startWave(getSky());
      dispatch({ type: 'startWave' });
    },
    /** Moves everything for one frame. */
    playFrame: (seconds: number) => {
      const before = getSky();
      const after = moveSky(before, seconds, Math.random);
      sky.current = after;
      if (after.bumps !== before.bumps || after.lifeLeft !== before.lifeLeft) {
        const { bumps, lifeLeft } = after;
        dispatch({ type: 'changeLife', bumps, lifeLeft });
      }
      if (after.aliensZapped !== before.aliensZapped) {
        dispatch({ type: 'zapAliens', aliensLeft: findAliensLeft(after).length });
      }
    },
    startOver: () => openWave(waveIndex),
    nextWave: () => {
      // A quick second tap must not skip a Wave.
      if (stage === 'cleared' && !isLastWave(session)) openWave(waveIndex + 1);
    },
    playAgain: () => openWave(0, pickWaves(levelWaves)),
  };
}

export type SpaceFighterPlaySession = ReturnType<typeof useSpaceFighterSession>;
