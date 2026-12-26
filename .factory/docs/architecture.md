# Architecture — Simple Games

## System Overview
One React Native app built with Expo, running on Android, iPhone, tablets and the web from a single codebase. There is no backend. All game logic runs on the device, and all saved progress stays there.

Main parts:
- **App shell** — Games Directory, Game Details and About screens, plus navigation
- **Games** — each game is a self-contained module that supplies its own details, levels, logic and play screen. The shell reads games from one list and knows nothing about their rules.
- **Saved Progress** — a small storage module; the only code that touches the storage library
- **Theme and text** — shared design tokens, and all user-facing English text kept in one place so languages can be added later

## Stack Decisions

| Decision | Choice | Notes |
|----------|--------|-------|
| Repository structure | Single project | No monorepo tool |
| Frontend framework | React Native + Expo, TypeScript (strict) | Use the current stable Expo SDK at scaffold time |
| Platforms | Android, iOS, web | Web through `react-native-web` |
| Navigation | Expo Router | File-based routes; gives the web version real URLs |
| Local storage | `@react-native-async-storage/async-storage` | Same API on Android, iOS and web. Not encrypted, which is fine: nothing personal is stored |
| Animation | `react-native-reanimated` | Details in ux.md |
| Vector art | `react-native-svg` | Block faces and game pictures |
| Games in constant motion | Canvas | Browser `<canvas>` on the web, `@shopify/react-native-skia` on Android and iPhone. See Canvas |
| Fonts | `expo-font`, with font files bundled | Grandstander and Nunito; never loaded from Google at runtime |
| Backend runtime + framework | None | |
| API style | None | |
| Database | None | Progress is a few small key-value records |
| ORM / query builder | None | |
| Auth strategy | None | |
| Real-time strategy | None | |
| Docker (local dev) | No | Nothing to run in it |
| Automated tests | None | Developer decision. Quality checks are the type check, build, lint and playing the app |
| Code style enforcement | ESLint (`eslint-config-expo`) + Prettier | |
| Native builds | EAS Build (cloud) | Development is on Windows, and iOS cannot be built locally without a Mac |

Install native libraries with `npx expo install` so versions match the SDK.

## Canvas
Games where things move all the time, such as Brick Breaker and Space Fighter, are drawn on a canvas. Turn-based games are not: they use normal components and `react-native-svg`.

- On the web it is the browser's own `<canvas>`. React Native has no canvas, so Android and iPhone use `@shopify/react-native-skia`.
- Skia also works on the web, but would add several MB to the first visit. It must not get into the web version.
- A game paints with a small shared Brush, so its painting code is written once. It also paints SVG paths, so that one drawing works on the canvas and in `react-native-svg`.
- Text and buttons stay normal components, for screen readers and the keyboard.

## Commands

| Purpose | Command |
|---------|---------|
| Start dev server | `npx expo start` |
| Start web only | `npx expo start --web` |
| Type check | `npx tsc --noEmit` |
| Lint | `npx expo lint` |
| Build check (all platforms, JavaScript bundle) | `npx expo export` |
| Web release build, with offline support | `npm run build:web` |
| Native build | `npx eas-cli build --platform <android or ios>` — requires developer approval |

`npx expo export` is the build step of the task cycle. It proves the code bundles for every platform, but it does not compile the native apps.

## Local Storage
- All reads and writes go through the Saved Progress module. Screens and games never import AsyncStorage directly.
- Saved per game: the last level picked and the best result per level. Nothing else is saved.
- Records carry a version number so their shape can change later.
- Missing or damaged data is treated as no progress. It must never stop a child from playing.
- Progress is not synced between devices.

## Offline
- **Android and iOS:** offline by default, because code, fonts and art ship inside the app.
- **Web:** needs a service worker and web app manifest. Expo does not generate a service worker, so Workbox runs as a step after the web export (`npm run build:web`). All files are saved on the first visit. A new release waits until the app is fully closed, so it never reloads during play.

## Web Hosting
- GitHub Pages, in the `/simple-games/` subfolder. `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
- `baseUrl` in `app.json` covers scripts, assets and routes. The addresses in `public/` and `workbox-config.js` are written out and must match it.
- `404.html` is a copy of `index.html`, so direct links open the app. It is added after Workbox runs, so it is not saved for offline play.

## Privacy Rules
- No analytics, advertising, crash-reporting or tracking libraries.
- No runtime network requests, apart from the web version loading its own files.
- Do not add `expo-updates`: it contacts a server when the app starts.
- Request no device permissions. On Android, `app.json` also blocks the ones Expo adds by default, including internet access.
- Keep saved progress out of device backups (`allowBackup` is off; AsyncStorage does this itself on iPhone).
- No links that leave the app.

## Project Structure

```
simple-games/
├── CLAUDE.md
├── .factory/            ← factory docs, tasks, skills, logs
├── .github/workflows/   ← publishes the web version
├── mockups/             ← design source files, not shipped
├── assets/              ← icons, splash screen
├── public/              ← web page template, manifest and icons
├── src/
│   ├── app/             ← Expo Router routes only, kept thin
│   ├── games/           ← one folder per game
│   └── shared/          ← theme, components, saved progress, text
├── app.json             ← Expo config
├── eas.json             ← native build profiles
├── workbox-config.js    ← offline web build
└── package.json
```

The full tree is defined in frontend.md.

## Open Questions
- [ ] Are store releases part of v1, or is v1 done when it runs on all platforms? Default: v1 is store-ready, and publishing is a separate step.
- [ ] Store releases need paid Apple and Google developer accounts and must meet both stores' rules for kids' apps, including a privacy policy.
- [ ] App ids are not chosen yet. They are needed for the first store build and cannot change after release.
- [x] Where will the web version be hosted? On GitHub Pages; see Web Hosting.
- [ ] "Local storage between devices" was read as one library for all device types, not syncing. Confirm.
