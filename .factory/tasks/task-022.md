# Task 022 — Keep Games Separate with Lint

## Objective
Make `npx expo lint` fail when code crosses the Domain Boundaries in frontend.md: when a game imports another game, or when shared code imports a game. Today these are only written rules. No new package is needed: `import/no-restricted-paths` comes with `eslint-config-expo`.

## Context

- [x] Read .factory/docs/app.md — always
- [x] Read .factory/docs/frontend.md — Domain Boundaries, and Adding a game
- [x] Read .factory/docs/architecture.md — Stack Decisions, code style enforcement

## Scope

| Action | File |
|--------|------|
| Modify | eslint.config.js |
| Update | .factory/docs/frontend.md — say that lint checks the boundaries |

The boundaries to check:

| Code in | Must not import from |
|---------|----------------------|
| `src/games/<game>` | another game, `gamesDirectory.ts`, `src/screens`, `src/app`. `game.types.ts` is allowed |
| `src/shared` | `src/games`, `src/screens`, `src/app` |
| `src/screens` | `src/games`, apart from `game.types.ts` |

Read the game folder names from `src/games` in the config, so a new game is covered without changing it. Give each boundary a `message` that says what to do instead.

## Acceptance Criteria

- [x] Lint passes on the current code, with no `eslint-disable` added
- [x] Lint fails when a game imports another game, both through `@/games/...` and through `../<other-game>/...`
- [x] Lint fails when shared code imports a game, or `game.types.ts`
- [x] Lint fails when a screen imports a specific game
- [x] A type-only import across a boundary fails too
- [x] A new folder in `src/games` is covered without changing the config
- [x] The files made to try the failures are deleted
- [x] No package is added; package.json and package-lock.json are unchanged
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
None.

## Developer Review (optional — do after the AI cycle completes)
- [ ] Import one game from another in the editor, and check that the message is clear

## Notes

Requested by the developer on 2026-12-25, instead of moving to an Nx monorepo.

Tried while planning, with a temporary config outside the project: the current code passes, and imports from game to game (both path styles), shared to `game.types.ts` and screen to game all fail.

- Lint also stops games from importing `src/screens` and `src/app`, shared code from importing `src/screens` and `src/app`, and screens from importing `gamesDirectory.ts`.
- Each failure was tried with temporary files, including a new game folder, which was covered without changing the config. The files are deleted.
- Not checked by lint: that `logic/` has no React, storage or timers, and that screens do not import routes. Neither was in this task's scope.

**Completed 2026-12-25.** No app code changed. The Games Directory, a Game Details screen and a play screen were opened in Chrome only.
