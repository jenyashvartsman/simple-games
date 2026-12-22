# Task 001 — Project Setup and Foundation

## Objective
Create the Expo app in the project root, and build what every screen depends on: theme, fonts, shared components, motion rules and the crash screen.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/architecture.md
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/docs/ux.md

## Scope

| Action | File |
|--------|------|
| Create | package.json, app.json, tsconfig.json, .gitignore, ESLint and Prettier config |
| Create | src/app/ — all routes from frontend.md, with placeholder screens |
| Create | src/shared/theme/, src/shared/components/, src/shared/motion/, src/shared/text/ |
| Create | src/screens/crash/CrashScreen.tsx |
| Create | README.md — setup, commands and architecture overview |

Packages: Expo and its default dependencies, expo-router, react-native-web, react-native-reanimated, react-native-svg, react-native-safe-area-context, expo-font, expo-splash-screen, the Grandstander and Nunito font packages, eslint-config-expo, prettier. Installing them needs developer approval.

## Acceptance Criteria

- [x] The app starts with `npx expo start --web`; every route opens
- [x] No sample code, test tooling, analytics or `expo-updates`
- [x] Fonts load from inside the app; if they fail, the app still opens
- [x] Shared buttons meet the sizes in ux.md, have screen-reader labels and show a focus ring on the web
- [x] Animations become instant with reduced motion
- [x] An unexpected error shows CrashScreen; an unknown address goes to the Games Directory
- [x] Existing files (`CLAUDE.md`, `.claude/`, `.factory/`, `mockups/`) are unchanged
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
None

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Open it on a phone with Expo Go

## Notes
The Expo generator may refuse a folder that is not empty, and its template may include its own CLAUDE.md. Generate into a temporary folder, then move files in without overwriting anything. This is not a git repository yet: ask the developer whether to run `git init`.

**Completed 2026-12-22.** Expo SDK 58, React Native 0.88, React 19.3.

Decisions:
- The web version is a single-page build (`web.output: single`), so the host must serve `index.html` for every address.
- Expo Router's built-in `/_sitemap` page is turned off in `app.json`, so that address also goes to the Games Directory. After changing router options, run `npx expo export --clear`, or the old setting stays cached.
- Font weights are imported one by one. Importing a whole font package would ship every weight.
- `src/shared/components/useFocusRing.ts` was added. It is not in the frontend.md tree.
- The icon and splash image are placeholders until Task 005.

For later tasks:
- Task 002: replace the placeholder routes and delete `src/screens/PlaceholderScreen.tsx`. Unknown game and level ids currently open a placeholder, because there is no games list yet.
- Task 005: fonts are exported under `dist/assets/node_modules/`. Some web hosts skip folders with that name, so check this when choosing one.
- `npm audit` reports 18 issues (4 moderate, 14 high). Those reviewed were denial-of-service and parsing or escaping bugs in indirect dependencies. The suggested fix is a forced one that may break version matching with the SDK, so nothing was changed.

Checked in Chrome only, at 390 wide with one page at 1280. The crash screen was checked with a temporary route, since removed. Not checked: Android, iPhone, Safari, Firefox, or a real screen reader.
