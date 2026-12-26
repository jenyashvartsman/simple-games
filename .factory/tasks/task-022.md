# Task 022 — Keep Games Separate with Lint

## Objective
Make `npx expo lint` fail when code crosses the Domain Boundaries in frontend.md: when a game imports another game, or when shared code imports a game. Today these are only written rules. No new package is needed: `import/no-restricted-paths` comes with `eslint-config-expo`.

## Context

- [ ] Read .factory/docs/app.md — always
- [ ] Read .factory/docs/frontend.md — Domain Boundaries, and Adding a game
- [ ] Read .factory/docs/architecture.md — Stack Decisions, code style enforcement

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

- [ ] Lint passes on the current code, with no `eslint-disable` added
- [ ] Lint fails when a game imports another game, both through `@/games/...` and through `../<other-game>/...`
- [ ] Lint fails when shared code imports a game, or `game.types.ts`
- [ ] Lint fails when a screen imports a specific game
- [ ] A type-only import across a boundary fails too
- [ ] A new folder in `src/games` is covered without changing the config
- [ ] The files made to try the failures are deleted
- [ ] No package is added; package.json and package-lock.json are unchanged
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
None.

## Developer Review (optional — do after the AI cycle completes)
- [ ] Import one game from another in the editor, and check that the message is clear

## Notes

Requested by the developer on 2026-12-25, instead of moving to an Nx monorepo.

Tried while planning, with a temporary config outside the project: the current code passes, and imports from game to game (both path styles), shared to `game.types.ts` and screen to game all fail.
