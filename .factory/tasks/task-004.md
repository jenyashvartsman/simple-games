# Task 004 — Block Swap: Play

## Objective
Make Block Swap fully playable: the board, picking up and swapping, moves, hints, Start over, the win screen, saving the best result, and going to the next level.

## Context

- [ ] Read .factory/docs/app.md
- [ ] Read .factory/docs/frontend.md
- [ ] Read .factory/docs/ux.md
- [ ] Read .factory/docs/database.md
- [ ] Check mockups/game-1.html (open in a browser)

## Scope

| Action | File |
|--------|------|
| Create | src/games/block-swap/state/ — blockSwapReducer, useBlockSwapSession |
| Create | src/games/block-swap/components/ — Board, Block, PlayingPanel, SolvedPanel, BlockSwapPlay |
| Modify | src/app/games/[gameId]/play/[levelId].tsx |
| Update | README.md — features |

## Acceptance Criteria

### Functional (happy path)
- [ ] Picking up, putting down, swapping and move counting follow app.md
- [ ] The board fits on screen from 3×3 to 10×10: at 320 wide, in phone landscape, and at 1280 wide
- [ ] Start over restores the same board; Play again deals a new shuffle
- [ ] Solving shows "You did it!" and the number of moves ("1 move" for one), and saves the result only if it is the best
- [ ] Next opens the next level and saves it as the last level; after 10×10 the button is "All games"
- [ ] Stop and the device Back button return to Game Details, even after several levels
- [ ] Blocks, hints and the win message work with a screen reader
- [ ] Matches the mockup at 390 and 1280 wide

### Empty state
- [ ] Not applicable: a board always has blocks

### Error state
- [ ] An unknown level goes to the Games Directory; if saving fails, the child still sees the win screen

### Loading state
- [ ] The board appears at once

### Animation
- [ ] Swap takes 220 ms, pick up and fade 150 ms; instant with reduced motion. Quick taps are handled correctly. No confetti, no sound

### Technical
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
- Task 003 — Block Swap: Art and Rules

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Play 3×3 to a win, tap Next, then Stop, and check the best result
- [ ] Try 10×10 on a real phone: are the blocks easy to hit?

## Notes
Replace the current route when going to the next level, so Back returns to Game Details.

_Fill in after execution._
