/** What the device remembers about one Game. */
export type SavedProgress = {
  lastLevelId: string | null;
  /** Best Result per finished Level, by level id. */
  bestResults: Readonly<Record<string, number>>;
};

/** Saved Progress of every Game, by game id. */
export type SavedProgressByGame = Readonly<Record<string, SavedProgress>>;

export const noProgress: SavedProgress = { lastLevelId: null, bestResults: {} };
