# Simple Games

A small collection of simple games for kids aged 4–10, on Android, iPhone, tablets and the web. No ads, no sign-up, no tracking, and it works offline. It has nine games: Block Swap, a color-sorting puzzle; Garden Maze, where a mouse looks for cheese in the dark; Word Mix, where the letters of a word go back in order; Make the Number, where a child adds, subtracts and multiplies to reach a big number; Finish the Picture, where a child draws the missing half of a picture; Connect the Dots, where a child joins numbered dots to find a hidden picture; Hanoi Tower, where a child moves a tower ring by ring to another peg; Brick Breaker, where a child bounces a ball to break rows of bricks; and Space Fighter, where a child flies a rocket ship and zaps silly aliens.

Eight of them are playable at every level; Space Fighter can be seen, but not played yet. The app is not released yet, and has been checked on the web only. See [.factory/status.md](.factory/status.md) for progress.

## Features

- **Games Directory:** one large card for a single game, a grid for two or more
- **Game Details:** picture, how to play, and a level picker that remembers the last level
- **Block Swap:** swap touching blocks, by dragging or tapping, until every row, or every column, is one color. Start over keeps the board; Play again deals a new one
- **Garden Maze:** find the hidden cheese in a dark maze, at Easy, Medium or Hard. On the web, the arrow keys work too. Start over keeps the maze; Play again makes a new one
- **Word Mix:** put the letters of 5 random words back in order, by dragging or tapping, at Easy, Medium or Hard, with free hints. Play again picks new words
- **Make the Number:** make the big number from a few numbers and signs, by dragging or tapping, at five levels from Easy to Master, with free hints. Play again makes new puzzles
- **Finish the Picture:** draw the missing half of 3 random pictures with a finger, pen or mouse, at Easy, Medium or Hard, and get up to 3 stars for each. Play again picks new pictures. Drawings are not saved
- **Connect the Dots:** join 10, 20 or 40 numbered dots in order, by tapping or drawing, to find 3 random hidden pictures, with free hints. Play again picks new pictures
- **Hanoi Tower:** move a tower of 3, 4 or 5 rings to the peg with the star, by dragging or tapping, with free hints. A big ring never goes on a small one
- **Brick Breaker:** slide the paddle to bounce the ball and break 3 random pictures made of bricks, at Easy, Medium or Hard. A dropped ball comes back, so nobody can lose. Play again picks new pictures. On touch screens, drag the paddle and let go to start the ball. On the web, the arrow keys and Space work too
- **Space Fighter:** slide the ship, which zaps by itself, past the goo and clear 3 random waves of aliens, at Easy, Medium or Hard. The last wave has a big alien. A bump only makes the ship dizzy, so nobody can lose. Play again picks new waves. On touch screens, drag the ship and let go to start. On the web, the arrow keys and Space work too
- **Best results:** finished levels show a star, and the best result if the game has one
- **About:** a page for grown-ups, with the app version and an optional contact email
- **Saved progress:** kept on the device only. Missing or damaged data never stops play
- **Offline web version:** can be installed from the browser, and works without internet after one visit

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
| Build the web version for release | `npm run build:web` |
| Lint | `npx expo lint` |
| Check formatting | `npx prettier --check src` |
| Fix formatting | `npm run format` |

Install packages with `npx expo install <package>` so versions match the Expo SDK. There are no automated tests; each change is checked by the type check, build and lint, and by running the app.

## Architecture

One React Native app built with Expo and TypeScript. There is no backend: everything runs and stays on the device. Games in constant motion, such as Brick Breaker and Space Fighter, are drawn on a canvas: the browser's own on the web, and Skia on Android and iPhone.

| Folder | Contents |
|---|---|
| `src/app/` | Expo Router routes only, kept thin |
| `src/screens/` | App shell screens. They know no game rules |
| `src/games/` | One self-contained folder per game, and the list of games |
| `src/shared/` | Theme, components, motion, text and saved progress |
| `assets/` | App icon and splash image |
| `.github/workflows/` | Publishes the web version to GitHub Pages |
| `public/` | Web page template, web app manifest and web icons |
| `mockups/` | Design source files, not shipped |
| `.factory/` | Product and technical docs, tasks and progress log |

`shared` imports from none of the others, screens never import a specific game, and games never import each other.

## Releasing

Raise `version` in `app.json` for each release. The About screen shows it.

### Web

```
npm run build:web
```

This exports the site to `dist/` and adds `sw.js`, the service worker that makes it work offline. `npx expo export` alone does not add it, and neither does the dev server.

The site is hosted on GitHub Pages, in the `/simple-games/` subfolder. Every push to `main` builds and publishes it, through `.github/workflows/deploy.yml`. To publish without a push, run "Deploy web version" from the repository's Actions tab.

Set this up once, before the first push: in the repository's Settings → Pages, set Source to "GitHub Actions". On a free GitHub plan, the repository must be public.

The dev server serves the app from the root, without the subfolder.

**Moving to another address.** The subfolder is written in `app.json` (`baseUrl`), `public/index.html`, `public/manifest.json` and `workbox-config.js`. Change it in all four, or remove it if the app is at the root, as with a custom domain. Progress saved in the browser does not move to a new address. Any static host works if it:

- serves the site over HTTPS
- opens the app for addresses that are not files, such as `/simple-games/games/block-swap`. On GitHub Pages, a copy of `index.html` named `404.html` does this
- serves every file, including folders named `_expo` and `node_modules`. Some hosts skip these, and if a single file is missing, offline play does not work
- does not add analytics or other scripts

Players get a new release after they fully close the app and open it again. It never reloads during play.

### Android and iPhone

Not released yet. Before the first store build:

1. Choose the app ids and add them to `app.json` as `android.package` and `ios.bundleIdentifier`. They cannot change after release.
2. Add a contact to `PRIVACY.md` and to the About screen, and publish `PRIVACY.md` at a public web address.
3. Open Expo, Apple and Google developer accounts. Check the current store rules for kids' apps.

Then build with the profiles in `eas.json`. This uses an online account and may cost money:

| Purpose | Command |
|---|---|
| Android test build (APK) | `npx eas-cli build --platform android --profile preview` |
| Store build | `npx eas-cli build --platform <android or ios> --profile production` |

The Android app removes even the internet permission, so check a test build on a real phone first. See [PRIVACY.md](PRIVACY.md) for what the app stores.

## Adding a game

1. Create `src/games/<new-game>/` with an object that implements the `Game` type from `src/games/game.types.ts`: its text, picture, how to play, levels, and the component that plays a level.
2. Add it to the list in `src/games/gamesDirectory.ts`.

Nothing in `src/screens/` or `src/app/` should need to change. Never change a game or level `id` after release, because saved progress depends on it.

The full rules are in [architecture.md](.factory/docs/architecture.md) and [frontend.md](.factory/docs/frontend.md).
