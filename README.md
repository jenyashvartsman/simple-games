# Simple Games

A small collection of simple games for kids aged 4–10, on Android, iPhone, tablets and the web. No ads, no sign-up, no tracking, and it works offline. The first game is Block Swap, a color-sorting puzzle.

Block Swap is playable from 3×3 to 10×10. The app is not released yet, and has been checked on the web only. See [.factory/status.md](.factory/status.md) for progress.

## Features

- **Games Directory:** one large card for a single game, a grid for two or more
- **Game Details:** picture, how to play, and a level picker that remembers the last level
- **Block Swap:** swap touching blocks until every row, or every column, is one color. Start over keeps the board; Play again deals a new one
- **Best results:** finished levels show a star and the best result
- **About:** a page for grown-ups, with the app version and an optional contact email
- **Saved progress:** kept on the device only. Missing or damaged data never stops play

To show a contact email on the About page, set `about.contactEmail` in `src/shared/text/appText.ts`.

## Setup

You need a current LTS version of Node.js.

```
npm install
npx expo start
```

Press `w` to open the web version, or scan the QR code with Expo Go on a phone.

## Commands

| Purpose | Command |
|---|---|
| Start the app | `npx expo start` |
| Start the web version only | `npx expo start --web` |
| Type check | `npx tsc --noEmit` |
| Build check for all platforms | `npx expo export` |
| Lint | `npx expo lint` |
| Check formatting | `npx prettier --check src` |
| Fix formatting | `npm run format` |

Install packages with `npx expo install <package>` so versions match the Expo SDK. There are no automated tests; each change is checked by the type check, build and lint, and by running the app.

## Architecture

One React Native app built with Expo and TypeScript. There is no backend: everything runs and stays on the device.

| Folder | Contents |
|---|---|
| `src/app/` | Expo Router routes only, kept thin |
| `src/screens/` | App shell screens. They know no game rules |
| `src/games/` | One self-contained folder per game, and the list of games |
| `src/shared/` | Theme, components, motion, text and saved progress |
| `assets/` | App icon and splash image |
| `mockups/` | Design source files, not shipped |
| `.factory/` | Product and technical docs, tasks and progress log |

`shared` imports from none of the others, screens never import a specific game, and games never import each other.

## Adding a game

1. Create `src/games/<new-game>/` with an object that implements the `Game` type from `src/games/game.types.ts`: its text, picture, how to play, levels, and the component that plays a level.
2. Add it to the list in `src/games/gamesDirectory.ts`.

Nothing in `src/screens/` or `src/app/` should need to change. Never change a game or level `id` after release, because saved progress depends on it.

The full rules are in [architecture.md](.factory/docs/architecture.md) and [frontend.md](.factory/docs/frontend.md).
