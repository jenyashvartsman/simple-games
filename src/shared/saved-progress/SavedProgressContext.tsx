import { createContext, use, useCallback, useMemo, useRef, useState, type ReactNode } from 'react';

import { noProgress, type SavedProgress, type SavedProgressByGame } from './savedProgress.types';
import { saveGameProgress } from './savedProgressStorage';

type SavedProgressContextValue = {
  progressByGame: SavedProgressByGame;
  updateProgress: (gameId: string, update: (progress: SavedProgress) => SavedProgress) => void;
};

const SavedProgressContext = createContext<SavedProgressContextValue | null>(null);

type SavedProgressProviderProps = {
  /** Read from storage once, before the app opens. */
  loadedProgress: SavedProgressByGame;
  children: ReactNode;
};

export function SavedProgressProvider({ loadedProgress, children }: SavedProgressProviderProps) {
  const [progressByGame, setProgressByGame] = useState(loadedProgress);
  // Two updates in the same moment must build on each other.
  const latestProgress = useRef(loadedProgress);

  const updateProgress = useCallback<SavedProgressContextValue['updateProgress']>(
    (gameId, update) => {
      const current = latestProgress.current[gameId] ?? noProgress;
      const updated = update(current);
      if (updated === current) return;

      latestProgress.current = { ...latestProgress.current, [gameId]: updated };
      setProgressByGame(latestProgress.current);
      void saveGameProgress(gameId, updated);
    },
    [],
  );

  const contextValue = useMemo(
    () => ({ progressByGame, updateProgress }),
    [progressByGame, updateProgress],
  );

  return <SavedProgressContext value={contextValue}>{children}</SavedProgressContext>;
}

/** Saved Progress of one Game, and the two ways it can change. */
export function useSavedProgress(gameId: string) {
  const savedProgress = use(SavedProgressContext);
  if (!savedProgress) throw new Error('useSavedProgress needs a SavedProgressProvider');
  const { progressByGame, updateProgress } = savedProgress;

  const rememberLastLevel = (levelId: string) =>
    updateProgress(gameId, (progress) =>
      progress.lastLevelId === levelId ? progress : { ...progress, lastLevelId: levelId },
    );

  /** Keeps the result only if it is the first or the best for this level. */
  const recordResult = (
    levelId: string,
    result: number,
    isBetterResult: (next: number, best: number) => boolean,
  ) =>
    updateProgress(gameId, (progress) => {
      const best = progress.bestResults[levelId];
      if (best !== undefined && !isBetterResult(result, best)) return progress;
      return { ...progress, bestResults: { ...progress.bestResults, [levelId]: result } };
    });

  return { ...(progressByGame[gameId] ?? noProgress), rememberLastLevel, recordResult };
}
