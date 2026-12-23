# Task 011 — Make the Number: Play

## Objective
Make Make the Number fully playable at all five levels: tapping Numbers and Signs into place, taking them back, Hint, the wrong and solved states, moving through 5 Puzzles, saving the finished level, and going to the next level.

## Context

- [ ] Read .factory/docs/app.md — Make the Number rules, added in Task 010
- [ ] Read .factory/docs/frontend.md
- [ ] Read .factory/docs/ux.md
- [ ] Read .factory/docs/database.md
- [ ] Check mockups/make-the-number.html (open in a browser)

## Scope

| Action | File |
|--------|------|
| Create | src/games/make-the-number/state/ — makeTheNumberReducer, useMakeTheNumberSession |
| Create | src/games/make-the-number/components/ — Target, AnswerRow, NumberTiles, NumberTile, SignButtons, SignButton, PlayingPanel, SolvedPanel, useAnswerFocus, useMakeTheNumberLayout |
| Modify | src/games/make-the-number/components/MakeTheNumberPlay.tsx — replaces the temporary screen |
| Update | .factory/docs/ux.md and frontend.md — if details change while building |
| Update | README.md — summary and features |

## Acceptance Criteria

### Functional (happy path)
- [ ] Tapping a Number puts it in the first empty Place for a Number and leaves a faded gap. Tapping it in the Answer takes it back to the same gap
- [ ] Tapping a Sign puts it in the first empty Place for a Sign, and the Sign can be used again. Tapping it in the Answer takes it back
- [ ] At Level 1 the + Signs are already in the Answer, cannot be taken back, and there is no row of Signs
- [ ] When every Place is full but wrong, the Answer shakes and the text says what it makes, such as "That makes 19. Tap to change it."
- [ ] When working from left to right would give something else, the text says "× goes first. That makes 23." A total below zero reads "less than 0"
- [ ] Hint works at any time before the Puzzle is solved, including when the Answer is full but wrong
- [ ] A solved Puzzle turns green and shows "You made 50!" and a large "Next number" button. Nothing can be taken back
- [ ] The top bar shows the level name in the center and the count on the right, such as "1/5"
- [ ] After the fifth Puzzle the large button is "Next: Level 2", or "All games" after Level 5, with a smaller "Play again" button
- [ ] The finished level is saved once, only after the fifth Puzzle, and its button in Game Details then shows a star, also after closing and reopening the app
- [ ] "Next: Level 2" opens the next level and saves it as the last level; "Play again" makes new Puzzles at the same level
- [ ] Stop and the device Back button return to Game Details, even after several levels
- [ ] The Target, Answer, Numbers, Signs, message and Hint all fit without scrolling at every level: at 320×568, 390×844, phone landscape and 1280×800
- [ ] Matches the mockup at 390 and 1280 wide, apart from the differences listed in Notes
- [ ] On the web, the game can be played by keyboard with a visible focus ring, and focus is not lost when a Number or Sign moves
- [ ] With a screen reader, buttons have labels such as "Number 3", "plus" and "Take back times", the count reads "Number 1 of 5", and the wrong and solved messages are announced

### Empty state
- [ ] Empty Places have a dashed outline, square for a Number and round for a Sign, and the text says what to tap, such as "Tap three numbers and two signs."

### Error state
- [ ] An unknown level goes to the Games Directory; if saving fails, the child still sees the win screen

### Loading state
- [ ] Not applicable: Puzzles appear at once

### Animation
- [ ] The Answer shakes for 400 ms when it is wrong; no shake with reduced motion, only the text. It never delays a tap. Numbers and Signs move at once. No confetti, no sound

### Technical
- [ ] Works offline in the web build (`npm run build:web`)
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
- Task 010 — Make the Number: Art and Rules

## Developer Review (optional — do after the AI cycle completes)
- [ ] Open the app and check that this works end to end
- [ ] Play Level 1 to a win, tap Next, then Stop, and check the star
- [ ] Try Level 5 on a real phone: are the Signs in the Answer easy to tap?
- [ ] Watch a child play Level 4: does "× goes first" help them?

## Notes

**Proposed differences from the mockup, to confirm**
- After the last Puzzle, the win screen works like the other games: Next or "All games", plus "Play again". The mockup has one button, which becomes "Play again" after Level 5.
- In phone landscape, which the mockup does not show, the Target and Answer are on the left, and the Numbers, Signs and Hint on the right, so everything fits.
- There is no Start over button, as in the mockup and Word Mix. Stopping partway saves nothing.

**From the mockup**
- Background #1D5FA8. Number tile #FFFFFF with edge #C3D5EA and #35193E digits; solved #8FE3AE with edge #3FA766. Sign #FFC1DB with #35193E, also when solved. Empty Place #123F75 with a 4 px dashed #9DC1E8 outline. Used gap #123F75 at 40%. Hint button #123F75. Target and "You made 50!" #FFD23F.
- "Make" is 21 / 24 (phone / wide), the Target 104 / 120.
- Answer: Numbers 78 / 112, Signs 44 / 60, gaps 8 / 18 across and 12 / 16 down. Phones break the row after the third Number; wide windows use one row.
- Numbers to pick: 76, 62 and 64 on phones with 4, 5 and 6 Numbers, 96 on wide windows; gap 11 / 16. Six Numbers are two rows of three on phones.
- Signs to pick: 64, gap 18 / 20. Message 18 / 21. Corner radius 22% of a tile, bottom edge 9%.
- One centered column at every width.

**Implementation**
- Keep the 5 Puzzles, their Answers and the current one in the reducer. Work out solved, wrong and the total; never store them.
- Sizes shrink together on narrow or short screens. The gaps beside tiles and Signs can be tapped too.
- `GameTopBar` already has the count, and the shake duration already exists.
- No new packages are needed.
