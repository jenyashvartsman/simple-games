# Task 003 — Block Swap: Art and Rules

## Objective
Create the look and the rules of Block Swap: ten block faces, the game picture, the how-to-play example, and the shuffle, swap and solved rules.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/frontend.md
- [x] Read .factory/docs/ux.md
- [x] Check mockups/block-swap.html (open in a browser)

## Scope

| Action | File |
|--------|------|
| Create | src/games/block-swap/components/ — BlockFace, faces/, BlockSwapPicture, BlockSwapHowToPlay |
| Create | src/screens/about/AboutPicture.tsx |
| Create | src/games/block-swap/logic/ — board.types, shuffleBoard, swapBlocks, areTouching, isBoardSolved |
| Modify | src/games/block-swap/blockSwapGame.ts |

## Acceptance Criteria

- [x] Red, Yellow, Blue and Purple match the mockup art; the other six follow the rules in ux.md
- [x] All ten faces can be told apart in grayscale and at 36 px
- [x] The developer has seen and approved all ten faces
- [x] The directory card, Game Details and About show the real pictures
- [x] A board of size N has N blocks of each of N colors, and never starts solved
- [x] Only blocks next to each other, horizontally or vertically, can swap; the end of one row does not touch the start of the next
- [x] A board is solved when all rows, or all columns, are single-color
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 002 — App Shell

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Ask a child which blocks look the same

## Notes
Red, Yellow and Blue are in the Block Swap picture; Purple is in the About picture. Both are SVG files inside the bundled mockup: decode the `__bundler/manifest` JSON of block-swap.html, then the manifest of each nested page. The mockup also has working rules, but with fixed boards; v1 shuffles.

**Completed 2026-12-22.** The developer approved all ten faces.

New faces: Green has four eyes; Pink has closed eyes, cheeks and a tongue; Orange has angry eyebrows and a zigzag mouth; White is surprised, with solid dark eyes; Navy winks, in white; Brown has sunglasses and a toothy grin.

Decisions:
- Each Block has an `id` that moves with it, so Task 004 can animate swaps. A position is an index into `board.blocks`, row by row.
- `swapBlocks` returns the same board object when the two blocks do not touch, so no Move should be counted then.
- Face components draw shapes only and must sit inside an `Svg`. Use `BlockFace` for a single block.
- `faces/` also holds the shared parts `BlockBody`, `Eye` and `FaceLine`.
- `AboutPicture` repeats four faces, because screens never import from a game.
- `blockSwapGame.ts` needed no change.
- Fixed an error on About from Task 002: the empty contact email was rendered outside a text element.

The rules were checked with a temporary script for every size from 3 to 10. The screens were checked in Chrome only, at 390 and 1280 wide, plus Game Details at 320 and About at 700. The faces were checked in grayscale and at 36 px. Not checked on Android or iPhone.
