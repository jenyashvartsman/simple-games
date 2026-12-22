import AsyncStorage from '@react-native-async-storage/async-storage';

import { noProgress, type SavedProgress, type SavedProgressByGame } from './savedProgress.types';

const formatVersion = 1;

const storageKey = (gameId: string) => `simple-games/progress/${gameId}`;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** A record with the wrong shape counts as no progress. */
function parseProgress(record: string): SavedProgress {
  const saved: unknown = JSON.parse(record);
  if (!isPlainObject(saved) || saved.version !== formatVersion) return noProgress;

  const { lastLevelId, bestResults } = saved;
  if (lastLevelId !== null && typeof lastLevelId !== 'string') return noProgress;
  if (!isPlainObject(bestResults)) return noProgress;
  if (!Object.values(bestResults).every(Number.isFinite)) return noProgress;

  return { lastLevelId, bestResults: bestResults as Record<string, number> };
}

async function loadGameProgress(gameId: string): Promise<SavedProgress> {
  try {
    const record = await AsyncStorage.getItem(storageKey(gameId));
    return record === null ? noProgress : parseProgress(record);
  } catch {
    // Unreadable progress must never stop a child from playing.
    return noProgress;
  }
}

/** Never fails: a game whose progress cannot be read starts with none. */
export async function loadSavedProgress(gameIds: readonly string[]): Promise<SavedProgressByGame> {
  const entries = await Promise.all(
    gameIds.map(async (gameId) => [gameId, await loadGameProgress(gameId)] as const),
  );
  return Object.fromEntries(entries);
}

/** Never fails: if writing does not work, play continues with the progress in memory. */
export async function saveGameProgress(gameId: string, progress: SavedProgress): Promise<void> {
  try {
    const record = JSON.stringify({ version: formatVersion, ...progress });
    await AsyncStorage.setItem(storageKey(gameId), record);
  } catch {
    // Nothing to do, and nothing a child could do about it.
  }
}
