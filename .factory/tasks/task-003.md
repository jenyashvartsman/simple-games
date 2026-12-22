# Task 003 — Block Swap: Art and Rules

## Objective
Create the look and the rules of Block Swap: ten block faces, the game picture, the how-to-play example, and the shuffle, swap and solved rules.

## Context

- [ ] Read .factory/docs/app.md
- [ ] Read .factory/docs/frontend.md
- [ ] Read .factory/docs/ux.md
- [ ] Check mockups/game-1.html (open in a browser)

## Scope

| Action | File |
|--------|------|
| Create | src/games/block-swap/components/ — BlockFace, faces/, BlockSwapPicture, BlockSwapHowToPlay |
| Create | src/screens/about/AboutPicture.tsx |
| Create | src/games/block-swap/logic/ — board.types, shuffleBoard, swapBlocks, areTouching, isBoardSolved |
| Modify | src/games/block-swap/blockSwapGame.ts |

## Acceptance Criteria

- [ ] Red, Yellow, Blue and Purple match the mockup art; the other six follow the rules in ux.md
- [ ] All ten faces can be told apart in grayscale and at 36 px
- [ ] The developer has seen and approved all ten faces
- [ ] The directory card, Game Details and About show the real pictures
- [ ] A board of size N has N blocks of each of N colors, and never starts solved
- [ ] Only blocks next to each other, horizontally or vertically, can swap; the end of one row does not touch the start of the next
- [ ] A board is solved when all rows, or all columns, are single-color
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
- Task 002 — App Shell

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Ask a child which blocks look the same

## Notes
Red, Yellow and Blue are in the Block Swap picture; Purple is in the About picture. Both are SVG files inside the bundled mockup: decode the `__bundler/manifest` JSON of game-1.html, then the manifest of each nested page. The mockup also has working rules, but with fixed boards; v1 shuffles.

_Fill in after execution._
