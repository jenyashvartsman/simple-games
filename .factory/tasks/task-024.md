# Task 024 — Block Swap: Drag Blocks

## Objective
Let the child drag a Block onto a touching one to swap them. Tapping keeps working as it does now. This task also adds the shared part that tells a drag from a tap, which Tasks 025 and 026 use too.

## Context

- [ ] Read .factory/docs/app.md — Block Swap rules
- [ ] Read .factory/docs/architecture.md — no new libraries are needed
- [ ] Read .factory/docs/frontend.md — folder structure and domain boundaries
- [ ] Read .factory/docs/ux.md — Game (Block Swap), Motion, Accessibility
- [ ] Read src/games/hanoi-tower/components/Stand.tsx — how Hanoi Tower drags Rings

## Rules

- A **Drag** picks up the Block under the finger. The Block follows the finger along its row or its column, at most one place, and never off the Board.
- Letting go more than halfway to the touching Block makes a **Swap**, which counts as one **Move**. Letting go earlier puts the Block back and does not count.
- One Drag makes at most one Swap.
- A finger that moves less than 10 px taps. Tapping works as before.
- Starting a Drag puts down a Block that was picked up with a tap.
- A solved Board cannot be dragged.

## Scope

| Action | File |
|--------|------|
| Create | src/shared/drag/useDrag.ts — tells a drag from a tap, and follows one finger |
| Create | src/games/block-swap/logic/findDragTarget.ts — which touching position a Drag points to |
| Modify | src/games/block-swap/state/blockSwapReducer.ts, useBlockSwapSession.ts |
| Modify | src/games/block-swap/components/Board.tsx, Block.tsx, BlockSwapPlay.tsx |
| Modify | src/games/block-swap/components/BlockButton.tsx — only if needed to keep a drag from also tapping |
| Modify | src/games/block-swap/blockSwapText.ts |
| Update | .factory/docs/app.md, ux.md, frontend.md, README.md |

## Acceptance Criteria

- [ ] Dragging a Block past halfway onto a touching one swaps them and adds one Move
- [ ] Letting go before halfway puts the Block back and adds no Move
- [ ] A Block at the edge cannot be dragged off the Board, and no Drag moves a Block more than one place
- [ ] The Block that would be swapped is clearly marked during the Drag
- [ ] A Drag never also counts as a tap, wherever it ends
- [ ] Tapping, Tab and Enter work as before
- [ ] A second finger does not disturb a Drag
- [ ] A Drag can solve the Board, and the result is saved once with the right number of Moves
- [ ] The page does not scroll and no text is selected during a Drag
- [ ] Dragging works at 3×3 and 10×10, at 390 and 1280 wide
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Empty, Error, Loading and Animation
- **Empty, Error, Loading:** nothing new.
- **Interrupted drag:** the Block goes back, with no Move.
- **Animation:** the Block follows the finger at once. After letting go it slides to its place in 220 ms, as a Swap does now. With reduced motion this is instant.

## Dependencies
- Task 004 — Block Swap: Play (done)
- Task 020 — Hanoi Tower: Play (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Drag Blocks at 3×3 and 10×10 on a real Android phone and iPhone
- [ ] Check that a child finds dragging without being told
- [ ] Check that tapping still feels the same

## Notes
Requested by the developer on 2026-12-25.

Planned differences from `mockups/block-swap.html`, which has tapping only:
- Dragging is added. Tapping stays, because dragging does not work by keyboard or screen reader and is hard for some children.
- Hint: "Drag a block onto one that touches it." instead of "Tap a block to pick it up." After a tap it stays "Now tap a block that touches it."

Things to watch:
- The buttons on the Board stay, for taps, keyboard and screen readers. The Board takes a touch over from them once the finger has moved 10 px.
- In browsers, a mouse drag that ends on the button it started on also sends a click.
- On phones, the ScrollView must not take over a Drag.
