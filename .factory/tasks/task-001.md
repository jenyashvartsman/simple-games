# Task 001 — Project Setup and Foundation

## Objective
Create the Expo app in the project root, and build what every screen depends on: theme, fonts, shared components, motion rules and the crash screen.

## Context

- [ ] Read .factory/docs/app.md
- [ ] Read .factory/docs/architecture.md
- [ ] Read .factory/docs/frontend.md
- [ ] Read .factory/docs/ux.md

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

- [ ] The app starts with `npx expo start --web`; every route opens
- [ ] No sample code, test tooling, analytics or `expo-updates`
- [ ] Fonts load from inside the app; if they fail, the app still opens
- [ ] Shared buttons meet the sizes in ux.md, have screen-reader labels and show a focus ring on the web
- [ ] Animations become instant with reduced motion
- [ ] An unexpected error shows CrashScreen; an unknown address goes to the Games Directory
- [ ] Existing files (`CLAUDE.md`, `.claude/`, `.factory/`, `mockups/`) are unchanged
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
None

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Open it on a phone with Expo Go

## Notes
The Expo generator may refuse a folder that is not empty, and its template may include its own CLAUDE.md. Generate into a temporary folder, then move files in without overwriting anything. This is not a git repository yet: ask the developer whether to run `git init`.

_Fill in after execution._
