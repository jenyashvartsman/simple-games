# Task 010 — Make the Number: Art and Rules

## Objective
Add Make the Number as the fourth game, up to the point of playing it: its scope and rules in the docs, its picture, five levels, the number rules, its Game Details, and its card in the Games Directory. Task 011 makes it playable.

## Context

- [ ] Read .factory/docs/app.md
- [ ] Read .factory/docs/architecture.md
- [ ] Read .factory/docs/frontend.md — the Game contract and "Adding a game"
- [ ] Read .factory/docs/ux.md
- [ ] Read .factory/docs/database.md — the save format does not change
- [ ] Check mockups/make-the-number.html (open in a browser)

### Make the Number rules
To be added to app.md in this task.

- A **Puzzle** has a **Target**, the big number to make, and a few **Numbers** to make it from. All the Numbers in a Puzzle are different.
- The **Answer** is a row of **Places**: a Number, a **Sign**, a Number and so on. The Signs are +, − and ×.
- There are five levels:

| Level | Signs | Numbers shown | Numbers used | Numbers from | Target from |
|---|---|---|---|---|---|
| 1 | + | 4 | 3 | 1 to 6 | 6 to 15 |
| 2 | + − | 4 | 3 | 1 to 12 | 1 to 20 |
| 3 | + − | 5 | 4 | 2 to 12 | 1 to 20 |
| 4 | + − × | 5 | 4 | 2 to 9 | 31 to 60 |
| 5 | + − × | 6 | 5 | 2 to 9 | 36 to 60 |

- One Number is always left over. Each Number can be used once. A Sign can be used many times.
- Tapping a Number puts it in the first empty Place for a Number, and tapping a Sign puts it in the first empty Place for a Sign. Tapping either one in the Answer takes it back. At Level 1 the Signs are already there and stay there.
- × goes first, as in school: 2 + 3 × 4 makes 14.
- The Puzzle is **solved** when every Place is full and the Answer makes the Target. Any Answer that makes it is right, not only the one the app had in mind.
- When every Place is full but the Answer makes something else, the child is told what it makes and can change it. There is no penalty.
- A **Hint** finds the right Answer closest to the child's, and puts right the first Place that differs. Hints are unlimited and free.
- A Play Session is 5 Puzzles with different Targets, made at random. Every Puzzle can be solved, and its Target is never one of its Numbers. From Level 2, the Answer the app has in mind uses −, and at Levels 4 and 5 the Target cannot be reached without ×.
- The level is **finished** when all 5 Puzzles are solved.
- Opening a level and **Play again** both make new Puzzles.

## Scope

| Action | File |
|--------|------|
| Create | src/games/make-the-number/ — makeTheNumberGame, makeTheNumberText, makeTheNumberLevels, makeTheNumberColors |
| Create | src/games/make-the-number/logic/ — puzzle.types, makePuzzle, pickPuzzles, workOut, workLeftToRight, placeNumber, placeSign, takeBack, giveHint, isPuzzleSolved |
| Create | src/games/make-the-number/components/ — MakeTheNumberPicture, MakeTheNumberHowToPlay, MakeTheNumberPlay (temporary) |
| Modify | src/games/gamesDirectory.ts |
| Modify | src/games/game.types.ts — `HowToPlay` receives the selected level; optional `Level.buttonName` |
| Modify | src/screens/game-details/ — GameDetailsScreen, LevelPicker, LevelButton |
| Modify | src/screens/games-directory/GamesDirectoryScreen.tsx — 4 columns on large windows |
| Move | src/games/word-mix/logic/inRandomOrder.ts to src/shared/random/, now used by two games |
| Update | .factory/docs/app.md, ux.md, frontend.md |

## Acceptance Criteria

### Functional (happy path)
- [ ] The Games Directory shows Block Swap, Garden Maze, Word Mix, then Make the Number: 2 columns on phones, 3 from 700 wide, 4 from 1100 wide
- [ ] All cards are readable and nothing is cut off at 320, 390, 700, 1100 and 1280 wide
- [ ] Make the Number's Game Details matches the mockup at 390 and 1280 wide: picture, text, five level buttons in one row ("1" over "+"), and blue level colors
- [ ] The how-to text changes with the picked level, such as "Use five numbers and four signs to make the big number at the top."
- [ ] A screen reader hears "Level 1", not "1"
- [ ] The game id is `make-the-number`; level ids are `level-1` to `level-5`
- [ ] The game picture matches the mockup art
- [ ] The Game Details of the other three games look and work the same as before
- [ ] The shell contains no Make the Number names or rules

### Rules
- [ ] Every Puzzle follows the level table, has different Numbers, can be solved, and its Target is not one of its Numbers
- [ ] A Play Session has 5 different Targets, and they vary from one time to the next
- [ ] × goes before + and −
- [ ] Any Answer that makes the Target is solved
- [ ] From any Answer, repeated Hints solve the Puzzle, and each Hint is quick enough not to be noticed

### Empty state
- [ ] Not applicable: a level always has Puzzles. With nothing finished, the buttons show no stars

### Error state
- [ ] An unknown Make the Number level in the web address goes to the Games Directory

### Loading state
- [ ] Not applicable: Puzzles are made on the device at once

### Animation
- [ ] Only the existing screen fade; instant with reduced motion

### Docs
- [ ] app.md: vision, target user, journey, domain model, core features, out of scope and design sources include Make the Number
- [ ] ux.md: Make the Number screens, colors and motion, and the 4-column grid
- [ ] frontend.md: folder tree and Game contract

### Technical
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
- Task 009 — Word Mix: Play (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Compare the directory and Make the Number's Game Details with the mockup
- [ ] Check that the other three games look the same as before
- [ ] Are the number ranges right for the children you have in mind?

## Notes

**Proposed differences from the mockup, to confirm**
- Puzzles are made at random on the device. The mockup has 5 fixed ones per level. The level table is worked out from its examples.
- From Level 2, the Answer the app has in mind always uses −. One mockup example at Level 2 only adds.
- 4 columns in the directory start at 1100 wide. The mockup shows them at 1280 and nothing in between.

**From the mockup**
- Card: "Add, subtract or multiply." Details: "Use three numbers to make the big number at the top." The words in the middle change: "three numbers and two signs" (2), "four numbers and three signs" (3 and 4), "five numbers and four signs" (5).
- Picture label: "Number tiles: 2 times 5 plus an empty space makes 13, with a 3 ready to go in". Picture background #1D5FA8.
- Level buttons: name "1" to "5" with the signs below. Selected #123F75 with white text; unselected #E5EEF8 with #123F75 text. Gap 8.
- The game picture is an SVG file in the export, with its digits already drawn as paths.
- The mockup's code has working rules for placing, taking back, × first and hints.

**Implementation**
- Until Task 011, `MakeTheNumberPlay` is a plain screen with a working Stop button.
- Save 1 for a finished level, as in Word Mix, so the save format and its version stay the same.
- Check the rules with a temporary script. Do not add automated tests.
- No new packages are needed.
