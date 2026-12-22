# Task 005 — Offline Web and Release

## Objective
Make the web version installable and playable offline, and prepare the store versions: icons, splash screen, build profiles and a privacy statement. Publishing is not included.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/architecture.md
- [x] Read .factory/docs/ux.md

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

- [x] After one visit, every web screen and level works with the network off, including after a reload
- [x] The browser offers to install the app; a new release never reloads the page during play
- [x] The app contacts no other site
- [x] No device permissions are requested
- [ ] The developer has chosen the app ids, which cannot change after release
- [x] PRIVACY.md matches how the app behaves
- [x] Every success criterion in app.md is checked; any that need a real device are listed for the developer
- [x] No placeholder text is left in the app
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 004 — Block Swap: Play

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Play on a real Android phone and iPhone in airplane mode
- [ ] Decide whether to open Apple and Google developer accounts

## Notes
Workbox loads its runtime from a Google CDN by default; bundle it locally (`inlineWorkboxRuntime: true`). Native builds need an Expo account and developer approval. Check the current store rules for kids' apps before submitting.

**Completed 2026-12-22, with one criterion open: the app ids are not chosen.** The developer asked to keep their name out of everything for now, so `app.json` has no ids, and the About screen and `PRIVACY.md` have no contact.

Checked in headless Chrome against the built site with its server switched off: every screen, all 8 board sizes after a reload, a 3×3 win, and the best result after a reload. Also checked: Chrome finds the app installable, no request goes to another site, and a new release waits during play and is used after closing and reopening. Safari and Firefox were not tried.

Success criteria in app.md:

| Criterion | Result |
|---|---|
| A child who cannot read starts a game within three taps | Three taps: game card, Start, first block. Not tried with a child |
| Fully playable in airplane mode | Web: yes. **Android and iPhone: needs a real device** |
| Every screen works on phone, tablet and desktop | Browser sizes checked in Tasks 002–004. **Real devices not tried** |
| No tap leads to an ad, purchase or outside page | Yes: no outside links on any screen |
| Sends no data to any server | Yes: no outside requests. Android also loses its internet permission |
| Progress is kept after closing and reopening | Web: kept after a reload. **Android and iPhone: needs a real device** |

Before a store release:
- Choose the app ids, and add a contact to About and `PRIVACY.md`.
- Try an Android build. The permissions were checked in the generated config only, not in a built app, and Expo's default internet permission is blocked.
- Confirm `usesNonExemptEncryption: false` in `app.json`. It tells Apple the app has no encryption of its own.

Decisions:
- The existing red block icon and splash image are kept as final. The web icons are resized from them.
- The web version must be hosted at the root of its address. README lists what the host must support.
- Android backup is off, so progress stays on the device, as `PRIVACY.md` says.
