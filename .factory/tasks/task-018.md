# Task 018 — Web Version on GitHub Pages

## Objective
Publish the web version at `https://jenyashvartsman.github.io/simple-games/`, rebuilt by GitHub Actions on every push to `main`. The app currently assumes it is served from the root of its own address, so it first has to work from the `/simple-games/` subfolder, including offline play.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/architecture.md — Offline, Privacy Rules, Open Questions
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/tasks/task-005.md — how offline web was built
- [x] Read README.md — Web release section
- [x] Read PRIVACY.md

## Scope

| Action | File |
|--------|------|
| Create | .github/workflows/deploy.yml |
| Modify | app.json — `experiments.baseUrl` |
| Modify | public/index.html, public/manifest.json — addresses |
| Modify | workbox-config.js — `navigateFallback` |
| Modify | src/shared/offline/keepWebAppOffline.ts — service worker address |
| Update | README.md, .factory/docs/architecture.md, .factory/docs/frontend.md |
| Update | PRIVACY.md — only if hosting on GitHub makes a statement in it untrue |

## Acceptance Criteria

Checked locally, with `dist/` served under `/simple-games/`:
- [x] The home screen, every game and the About screen open, with fonts, art and icons. No file returns 404
- [x] Moving between screens and the browser Back button keep the `/simple-games` address
- [x] A direct link such as `/simple-games/games/block-swap` opens that game on a first visit, through `404.html`
- [x] After one visit, the app opens and plays with the server stopped, including from a direct link
- [x] The web app manifest is valid, and its start address, scope and icons are inside `/simple-games/`
- [x] The app requests nothing outside its own address
- [x] `npx expo start --web` still works, and `npx expo export` still bundles Android and iOS

Workflow and docs:
- [x] The workflow runs on a push to `main` and by hand. It installs with `npm ci`, runs `npm run build:web`, copies `index.html` to `404.html` and deploys `dist/`
- [x] The workflow has only the permissions it needs: read contents, write Pages, and the id token
- [x] README describes the subfolder, the workflow and the one-time GitHub setting, and no longer says the app must be at the root
- [x] The hosting question in architecture.md is answered
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 005 — Offline Web and Release

## Developer Review (optional — do after the AI cycle completes)
Publishing needs the developer. The AI does not push or deploy without approval.
- [ ] The repository is public, or the GitHub plan allows Pages for private ones
- [ ] In Settings → Pages, set Source to "GitHub Actions"
- [ ] Push to `main`, and check that the workflow succeeds
- [ ] Open the live site on a phone and a computer. Try a direct link, then reload with the internet off

## Notes

**Implementation**
- `baseUrl` covers scripts, assets and routes. The addresses in `public/` and the Workbox settings are not covered, and must be changed by hand.
- Use `process.env.EXPO_BASE_URL` in `keepWebAppOffline.ts`, and check in the exported code that it was filled in.
- GitHub Pages cannot return `index.html` for unknown addresses, so `404.html` does it. The first visit to a direct link has status 404, but the app opens. Later visits come from the service worker.
- Copy `404.html` after Workbox runs, so it is not saved for offline play a second time.
- No new packages are needed.
- A custom domain would serve the app from the root, and would undo the subfolder changes. Progress saved in the browser does not move to a new address.

**Completed 2026-12-24. Not published yet:** the workflow has not run, because that needs a push.

- Checked in headless Chrome against the built site under `/simple-games/`, on a local server that answers unknown addresses with `404.html` and status 404, as GitHub Pages does. With the server stopped, the details screen and first level of every game, About and the home screen opened, and a Block Swap swap counted.
- Only the first level of each game was opened. Safari, Firefox and real phones were not tried.
- The dev server ignores the subfolder and serves the app from the root. The manifest and touch icon are therefore not found there, which only affects installing.
- PRIVACY.md is unchanged: it already says the website's host can see details such as an IP address.
- The public address contains the developer's GitHub name. Task 005 had kept their name out of everything; they accepted this address on 2026-12-24.
