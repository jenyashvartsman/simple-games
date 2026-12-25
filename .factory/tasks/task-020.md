# Task 020 — Hanoi Tower: Play

## Objective
Make Hanoi Tower fully playable at all three levels: dragging and tapping Rings, the message for a Ring that is too big, Hint and Start over, the win screen, saving the best result, and going to the next level.

## Context

- [ ] Read .factory/docs/app.md — Hanoi Tower rules, added in Task 019
- [ ] Read .factory/docs/frontend.md
- [ ] Read .factory/docs/ux.md
- [ ] Read .factory/docs/database.md
- [ ] Check mockups/hanoi-tower.html (open in a browser)

## Scope

| Action | File |
|--------|------|
| Create | src/games/hanoi-tower/logic/ — findPegAt, findRingPlace: where Pegs and Rings are on the Stand |
| Create | src/games/hanoi-tower/state/ — hanoiTowerReducer, useHanoiTowerSession |
| Create | src/games/hanoi-tower/components/ — Stand, PegButton, Ring, PlayingPanel, MovedPanel, useHanoiTowerLayout |
| Modify | src/games/hanoi-tower/components/HanoiTowerPlay.tsx — replaces the temporary screen |
| Modify | src/shared/theme/theme.ts, .factory/ux/theme.ts and src/shared/motion/useGameMotion.ts — duration of a Ring's slide |
| Update | .factory/docs/ux.md and frontend.md — if details change while building |
| Update | README.md |

## Acceptance Criteria

### Functional (happy path)
- [ ] Dragging a Top Ring to a Peg moves it there, with a mouse and with touch. The Ring follows the finger from where it was grabbed
- [ ] While a Ring is up, the Pegs it can go on light up, and the one under it is brighter
- [ ] Tapping a Peg picks up its Top Ring, and tapping another Peg puts it there. Tapping the same Peg puts it down
- [ ] A Ring dropped on a smaller one slides back, with "Too big! It needs a bigger ring under it." It is not a Move
- [ ] Only the Top Ring moves, wherever on its Peg the child touches. An empty Peg does nothing
- [ ] Dragging never scrolls the page, and a second finger does not disturb it. An interrupted drag puts the Ring back
- [ ] Hint gives the Ring a white edge and lights up its Peg until a Ring is moved, with "Drag the ring with the white edge to the bright peg."
- [ ] Start over puts the Tower back and counts Moves from 0
- [ ] Moving the last Ring shows "You did it!" and "15 moves. That’s the fewest possible!", or "18 moves. Can you do it in 15?"
- [ ] The large button is then "Next: Medium", or "All games" after Hard, with a smaller "Play again" button
- [ ] The top bar shows Stop and the level name
- [ ] The best result is saved once per moved Tower. Its level button shows a star and the fewest Moves so far, also after closing and reopening the app
- [ ] "Next: Medium" opens the next level and saves it as the last level
- [ ] A quick double tap at the end skips nothing
- [ ] Stop and the device Back button return to Game Details, even after several levels
- [ ] The Stand, texts and buttons all fit without scrolling, while playing and when done: at 320×568, 390×844, 568×320, 700×800 and 1280×800
- [ ] All levels, a dragged Ring and the win screen match the mockup at 390 and 1280 wide
- [ ] On the web, the whole game can be played by keyboard with a visible focus ring, and focus is not lost when the Tower is moved
- [ ] With a screen reader, each Peg is a button that says its Rings and whether one is picked up; messages and the result are announced

### Empty state
- [ ] At the start the message is "Drag the top ring to another peg."

### Error state
- [ ] An unknown level goes to the Games Directory; if saving fails, the child still sees the result

### Loading state
- [ ] Not applicable: the Tower appears at once

### Animation
- [ ] A Ring slides to its place in 220 ms; at once with reduced motion. It never delays a tap or a new drag

### Technical
- [ ] Works offline in the web build (`npm run build:web`)
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
- Task 019 — Hanoi Tower: Art and Rules

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Drag and tap Rings on a real phone: does the right one move?
- [ ] Watch a young child play Easy: do they find out how to move a Ring without reading?

## Notes

**From the mockup**
- Background #4B3BB3. The panel with the Pegs, the **Stand**, is #2E2380, 6 by 5, radius 30 / 44 (phone / wide). Hint and Start over: #2E2380, 56 tall, radius 24.
- In percent of the Stand: Pegs at 18, 50 and 82 across, 3.2 wide and 71 high; the base is 95 by 9. Rings are 15 to 30.5 wide, and 15, 13.5 or 12 high with 3, 4 or 5 of them.
- A Peg a Ring can go on is 12% white, and the one under the Ring, or in a Hint, 30%. A dragged Ring has a shadow. A Hint gives the Ring a white edge 5 wide.
- Title 36 on phones and 4.6% of the width, 40 to 60, on wide windows. Message 17 / 22.

**Differences from the mockup, confirmed by the developer on 2026-12-24**
- Tapping works too. After a Ring is picked up with a tap, the message is "Now tap another peg."
- After a level the smaller button is "Play again", and after Hard the large one is "All games", as in the other games. The mockup has "Do it again" there, and "Play again" after Hard.
- In phone landscape, which the mockup does not show, the Stand is on the left and the rest on the right. On short screens the Stand and texts shrink.

**Implementation**
- Use React Native's own touch handling, with the finger that started the drag, as in Connect the Dots. No gesture library.
- Keep the Rings' Pegs, the Moves, the picked up Ring, the Hint and "too big" in the reducer. Whether the Tower is moved is computed.
- No new packages are needed.
