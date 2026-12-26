import type { ComponentType } from 'react';

import type { WindowShape } from '@/shared/theme/useWindowShape';

/** One way to play a Game. Each Game defines its own kind of levels. */
export type Level = {
  /** Used in web addresses and saved progress. Never change it after release. */
  id: string;
  name: string;
  /** Smaller second line under the name, such as the size. It can depend on the window. */
  detail?: string | Readonly<Record<WindowShape, string>>;
};

/** Colors of the level buttons in Game Details. */
export type LevelColors = {
  selected: { background: string; text: string };
  unselected: { background: string; text: string };
};

/** How well a finished Play Session went. The Game decides what the number means. */
export type Result = number;

export type HowToPlayProps = {
  /** The level selected in Game Details. */
  level: Level;
};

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
  HowToPlay: ComponentType<HowToPlayProps>;
  /** In play order, with at least one level. */
  levels: readonly [Level, ...Level[]];
  /** Leave out to use the app's own colors. */
  levelColors?: LevelColors;
  isBetterResult: (next: Result, best: Result) => boolean;
  /** Short text for the level button. Leave out to show a finished level with only a star. */
  formatBestResult?: (result: Result) => string;
  Play: ComponentType<PlayProps>;
};
