# Task 021 — Hanoi Tower: Show Moves

## Objective
Show the number of Moves while the child plays Hanoi Tower, as Block Swap does. Until now it was shown only at the end.

## Context

- [x] Read .factory/docs/app.md — Hanoi Tower rules
- [x] Read .factory/docs/ux.md — Game (Block Swap) and Game (Hanoi Tower)

## Scope

| Action | File |
|--------|------|
| Modify | src/games/hanoi-tower/components/HanoiTowerPlay.tsx |
| Modify | src/games/hanoi-tower/hanoiTowerText.ts |
| Update | .factory/docs/app.md, ux.md |

## Acceptance Criteria

- [x] The top bar shows "Moves 0" at the start, and one more after each Move
- [x] Picking a Ring up, putting it back, or trying a Peg where it is too big does not count
- [x] Start over sets the count back to 0
- [x] The count at the end is the same as in the result
- [x] Everything still fits without scrolling at 320, 390 and 1280 wide
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 020 — Hanoi Tower: Play (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Play a level and check that the count is easy to see, but does not distract

## Notes

Requested by the developer on 2026-12-24, after Task 020.

- "Moves N" takes the place of the level name in the top bar. Both do not fit on a small phone. The mockup shows the level name, and no count until the end.

**Completed 2026-12-24.** Checked in Chrome only, on the exported web build at Hard, not on Android or iPhone.
