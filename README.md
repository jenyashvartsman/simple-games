# Simple Games

A small collection of simple games for kids aged 4–10, on Android, iPhone, tablets and the web. No ads, no sign-up, no tracking, and it works offline. The first game is Block Swap, a color-sorting puzzle.

The app is under construction: the screens are placeholders for now. See [.factory/status.md](.factory/status.md) for progress.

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
| `src/games/` | One self-contained folder per game (from Task 002) |
| `src/shared/` | Theme, components, motion and text used everywhere |
| `assets/` | App icon and splash image |
| `mockups/` | Design source files, not shipped |
| `.factory/` | Product and technical docs, tasks and progress log |

`shared` imports from none of the others, screens never import a specific game, and games never import each other.

The full rules are in [architecture.md](.factory/docs/architecture.md) and [frontend.md](.factory/docs/frontend.md).
