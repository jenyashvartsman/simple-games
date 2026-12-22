# Task 005 — Offline Web and Release

## Objective
Make the web version installable and playable offline, and prepare the store versions: icons, splash screen, build profiles and a privacy statement. Publishing is not included.

## Context

- [ ] Read .factory/docs/app.md
- [ ] Read .factory/docs/architecture.md
- [ ] Read .factory/docs/ux.md

## Scope

| Action | File |
|--------|------|
| Create | public/manifest.json, web icons, workbox-config.js, service worker registration |
| Create | assets/ — app icon, Android adaptive icon, splash image |
| Create | eas.json, PRIVACY.md |
| Modify | package.json — a `build:web` script; app.json — ids, version, icons, permissions |
| Update | README.md — accuracy check; add Releasing |

Packages: workbox-cli (development only). Installing them needs developer approval.

## Acceptance Criteria

- [ ] After one visit, every web screen and level works with the network off, including after a reload
- [ ] The browser offers to install the app; a new release never reloads the page during play
- [ ] The app contacts no other site
- [ ] No device permissions are requested
- [ ] The developer has chosen the app ids, which cannot change after release
- [ ] PRIVACY.md matches how the app behaves
- [ ] Every success criterion in app.md is checked; any that need a real device are listed for the developer
- [ ] No placeholder text is left in the app
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
- Task 004 — Block Swap: Play

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Play on a real Android phone and iPhone in airplane mode
- [ ] Decide whether to open Apple and Google developer accounts

## Notes
Workbox loads its runtime from a Google CDN by default; bundle it locally (`inlineWorkboxRuntime: true`). Native builds need an Expo account and developer approval. Check the current store rules for kids' apps before submitting.

_Fill in after execution._
