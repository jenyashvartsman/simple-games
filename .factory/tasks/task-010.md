# Task 010 — Make the Number: Art and Rules

## Objective
Add Make the Number as the fourth game, up to the point of playing it: its scope and rules in the docs, its picture, five levels, the number rules, its Game Details, and its card in the Games Directory. Task 011 makes it playable.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/architecture.md
- [x] Read .factory/docs/frontend.md — the Game contract and "Adding a game"
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md — the save format does not change
- [x] Check mockups/make-the-number.html (open in a browser)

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
| Create | src/games/make-the-number/logic/ — puzzle.types, makePuzzle, pickPuzzles, workOut, workLeftToRight, placeNumber, placeSign, takeBack, giveHint, isAnswerFull, isPuzzleSolved |
| Create | src/games/make-the-number/components/ — MakeTheNumberPicture, MakeTheNumberHowToPlay, MakeTheNumberPlay (temporary) |
| Modify | src/games/gamesDirectory.ts |
| Modify | src/shared/theme/theme.ts and .factory/ux/theme.ts — the width for 4 cards |
| Modify | src/games/game.types.ts — `HowToPlay` receives the selected level; optional `Level.buttonName` |
| Modify | src/screens/game-details/ — GameDetailsScreen, LevelPicker, LevelButton |
| Modify | src/screens/games-directory/GamesDirectoryScreen.tsx — 4 columns on large windows |
| Move | src/games/word-mix/logic/inRandomOrder.ts to src/shared/random/, now used by two games |
| Update | .factory/docs/app.md, ux.md, frontend.md |

## Acceptance Criteria

### Functional (happy path)
- [x] The Games Directory shows Block Swap, Garden Maze, Word Mix, then Make the Number: 2 columns on phones, 3 from 700 wide, 4 from 1100 wide
- [x] All cards are readable and nothing is cut off at 320, 390, 700, 1100 and 1280 wide
- [x] Make the Number's Game Details matches the mockup at 390 and 1280 wide: picture, text, five level buttons in one row ("1" over "+"), and blue level colors
- [x] The how-to text changes with the picked level, such as "Use five numbers and four signs to make the big number at the top."
- [x] A screen reader hears "Level 1", not "1"
- [x] The game id is `make-the-number`; level ids are `level-1` to `level-5`
- [x] The game picture matches the mockup art
- [x] The Game Details of the other three games look and work the same as before
- [x] The shell contains no Make the Number names or rules

### Rules
- [x] Every Puzzle follows the level table, has different Numbers, can be solved, and its Target is not one of its Numbers
- [x] A Play Session has 5 different Targets, and they vary from one time to the next
- [x] × goes before + and −
- [x] Any Answer that makes the Target is solved
- [x] From any Answer, repeated Hints solve the Puzzle, and each Hint is quick enough not to be noticed

### Empty state
- [x] Not applicable: a level always has Puzzles. With nothing finished, the buttons show no stars

### Error state
- [x] An unknown Make the Number level in the web address goes to the Games Directory

### Loading state
- [x] Not applicable: Puzzles are made on the device at once

### Animation
- [x] Only the existing screen fade; instant with reduced motion

### Docs
- [x] app.md: vision, target user, journey, domain model, core features, out of scope and design sources include Make the Number
- [x] ux.md: Make the Number screens, colors and motion, and the 4-column grid
- [x] frontend.md: folder tree and Game contract

### Technical
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 009 — Word Mix: Play (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Compare the directory and Make the Number's Game Details with the mockup
- [ ] Check that the other three games look the same as before
- [ ] Are the number ranges right for the children you have in mind?

## Notes

**Differences from the mockup, confirmed by the developer on 2026-12-23**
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

**Completed 2026-12-23.**

Decisions:
- The Answer the app has in mind never passes through a number below 0. A Hint can still lead to one that does, if it is closer to what the child has.
- Up to 5 levels share one row of buttons. Block Swap's 8 levels keep their rows of 4.
- From 700 to 1099 wide, the directory has 3 columns, so the fourth card sits alone in a second row.
- As with the other games, shared sizes stay as they are, so level names are 20 px, not 25 as in the mockup, and the Start button differs by a few pixels.

The rules were checked with a temporary script: 1,500 Play Sessions per level, and 400 Puzzles per level solved by Hints alone from random Answers. The slowest Hint took 8 ms on this computer; phones are slower and were not measured. The Game Details of the other three games are pixel-identical before and after at 320, 390, 700, 1100 and 1280 wide. Checked in Chrome only, using the exported web build with reduced motion on, not on Android or iPhone. "Level 1" was checked as the button's label, not with a real screen reader.

Later the same day, Task 011 replaced the level numbers with names, Easy to Master, removed `buttonName`, and put the five level buttons in rows of three and two.
