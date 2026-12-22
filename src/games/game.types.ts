import type { ComponentType } from 'react';

/** One way to play a Game. Each Game defines its own kind of levels. */
export type Level = {
  /** Used in web addresses and saved progress. Never change it after release. */
  id: string;
  name: string;
};

/** How well a finished Play Session went. The Game decides what the number means. */
export type Result = number;

export type PlayProps = {
  level: Level;
  /** Missing on the last level. */
  nextLevel?: Level;
  /** Call once each time the level is finished. */
  onFinish: (result: Result) => void;
  onNextLevel: () => void;
  onStop: () => void;
  onAllGames: () => void;
};

/** What every game provides. The app shell knows nothing else about a game. */
export type Game = {
  /** Used in web addresses and saved progress. Never change it after release. */
  id: string;
  name: string;
  shortDescription: string;
  /** Fills the space it is given, including its own background. */
  Picture: ComponentType;
  pictureLabel: string;
  /** Keeps the status bar readable where the picture is behind it. */
  isPictureDark: boolean;
  HowToPlay: ComponentType;
  /** In play order, with at least one level. */
  levels: readonly [Level, ...Level[]];
  isBetterResult: (next: Result, best: Result) => boolean;
  /** Short text for the level button. */
  formatBestResult: (result: Result) => string;
  Play: ComponentType<PlayProps>;
};
