# Task 004 — Block Swap: Play

## Objective
Make Block Swap fully playable: the board, picking up and swapping, moves, hints, Start over, the win screen, saving the best result, and going to the next level.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md
- [x] Check mockups/block-swap.html (open in a browser)

## Scope

| Action | File |
|--------|------|
| Create | src/games/block-swap/state/ — blockSwapReducer, useBlockSwapSession |
| Create | src/games/block-swap/components/ — Board, Block, PlayingPanel, SolvedPanel, BlockSwapPlay |
| Modify | src/app/games/[gameId]/play/[levelId].tsx |
| Update | README.md — features |

## Acceptance Criteria

### Functional (happy path)
- [x] Picking up, putting down, swapping and move counting follow app.md
- [x] The board fits on screen from 3×3 to 10×10: at 320 wide, in phone landscape, and at 1280 wide
- [x] Start over restores the same board; Play again deals a new shuffle
- [x] Solving shows "You did it!" and the number of moves ("1 move" for one), and saves the result only if it is the best
- [x] Next opens the next level and saves it as the last level; after 10×10 the button is "All games"
- [ ] Stop and the device Back button return to Game Details, even after several levels
- [ ] Blocks, hints and the win message work with a screen reader
- [x] Matches the mockup at 390 and 1280 wide

### Empty state
- [x] Not applicable: a board always has blocks

### Error state
- [x] An unknown level goes to the Games Directory; if saving fails, the child still sees the win screen

### Loading state
- [x] The board appears at once

### Animation
- [x] Swap takes 220 ms, pick up and fade 150 ms; instant with reduced motion. Quick taps are handled correctly. No confetti, no sound

### Technical
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 003 — Block Swap: Art and Rules

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Play 3×3 to a win, tap Next, then Stop, and check the best result
- [ ] Try 10×10 on a real phone: are the blocks easy to hit?

## Notes
Replace the current route when going to the next level, so Back returns to Game Details.

**Completed 2026-12-22.** Checked in headless Chrome only, not on Android or iPhone.

Not ticked, because they need a real device:
- Device Back: browser Back and Stop both return to Game Details after several levels, but the Android button was not tried.
- Screen readers: labels, picked state, live region and keyboard play work in the browser, but no screen reader was run. iPhones have no live regions, so the hint and win message are announced from code there.

Decisions:
- A block's look (`Block`) and its button (`BlockButton`) are separate. Buttons stay still while blocks slide, so quick taps land correctly and screen readers read the board row by row.
- Board padding, corners and gaps come from the mockup for every size. In the side-by-side layout, the padding is always 14.
- The board width follows ux.md, so at 1280×800 it is 608 wide; the mockup shows 532. The rest matches the mockup.
- The board is also limited by window height. On screens under 700 tall, spacing shrinks, and after a win the screen scrolls to the result if it does not fit.
- 10×10 blocks are about 36 px at 390 wide, 29 at 320 wide, 27 in landscape at 844×390, and 22 at 568×320.
- The `[levelId].tsx` route needed no change: Task 002 already handled Next, Stop, saving and unknown levels.
- `chosenState` moved from `LevelButton` to `shared/components`, because blocks need it too.
