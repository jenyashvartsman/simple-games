# Task 008 — Word Mix: Art and Rules

## Objective
Add Word Mix as the third game, up to the point of playing it: its scope and rules in the docs, its picture, 100 words per level, the word rules, its Game Details, and its card in the Games Directory. Task 009 makes it playable.

## Context

- [ ] Read .factory/docs/app.md
- [ ] Read .factory/docs/frontend.md — the Game contract and "Adding a game"
- [ ] Read .factory/docs/ux.md
- [ ] Read .factory/docs/database.md — the save format does not change
- [ ] Check mockups/game-3.html (open in a browser)

### Word Mix rules
To be added to app.md in this task.

- A **Word** is made of **Letters**. Levels: Easy 3 letters, Medium 5, Hard 7.
- Each level has a **Word List** of 100 Words, stored in the app.
- A Play Session is 5 different Words, picked at random from the level's Word List.
- The Letters of a Word are shown in a random order, the **Mix**. It never starts as the finished Word.
- The Word has one **Place** per Letter. Tapping a Letter in the Mix puts it in the first empty Place. Tapping a Letter in a Place takes it back.
- The Word is **solved** when every Place has the right Letter. Two of the same Letter, as in PANDA, can be used in either order.
- When all Places are full but the Word is wrong, the child is told so and can take Letters back. There is no penalty.
- A **Hint** keeps the Letters that are right from the start of the Word, sends the others back, and puts in the next right Letter. Hints are unlimited and free.
- The level is **finished** when all 5 Words are solved.
- Opening a level and **Play again** both pick new Words.

## Scope

| Action | File |
|--------|------|
| Create | src/games/word-mix/ — wordMixGame, wordMixText, wordMixLevels, wordMixColors |
| Create | src/games/word-mix/words/ — easyWords, mediumWords, hardWords |
| Create | src/games/word-mix/logic/ — word.types, pickWords, mixLetters, placeLetter, takeBackLetter, giveHint, isWordSolved |
| Create | src/games/word-mix/components/ — WordMixPicture, WordMixHowToPlay, WordMixPlay (temporary) |
| Modify | src/games/gamesDirectory.ts |
| Update | .factory/docs/app.md, ux.md, frontend.md |
| Update | CLAUDE.md — project summary, mockup list, Word Mix names |

The Game contract should need no changes: `Level.detail`, `levelColors` and a finished level with only a star already exist.

## Acceptance Criteria

### Functional (happy path)
- [ ] The Games Directory shows Block Swap, Garden Maze, then Word Mix, in the existing grid: 2 columns on phones, 3 on wide windows
- [ ] All three cards are readable and nothing is cut off at 320, 390, 700 and 1280 wide
- [ ] Word Mix's Game Details matches the mockup at 390 and 1280 wide: picture, text, three level buttons in one row ("Easy" over "3 letters"), and red level colors
- [ ] Level ids are `easy`, `medium` and `hard`; the game id is `word-mix`
- [ ] The game picture matches the mockup art
- [ ] The other two games look and work the same as before
- [ ] The shell contains no Word Mix names or rules

### Word Lists
- [ ] Each level has exactly 100 different Words, all A–Z capitals, of exactly 3, 5 and 7 letters
- [ ] The 15 mockup words are included
- [ ] Every Word is one a child knows, in American spelling: no names, brands, or rude, scary or violent words
- [ ] No Word's letters also spell another common word (such as CAT and ACT), so a correct answer is never called wrong

### Rules
- [ ] A Play Session has 5 different Words, and they vary from one time to the next
- [ ] A Mix has exactly the Letters of its Word and never spells it
- [ ] Repeated Letters work in either order
- [ ] From any arrangement, repeated Hints solve the Word

### Empty state
- [ ] Not applicable: a level always has Words. With nothing finished, the buttons show no stars

### Error state
- [ ] An unknown Word Mix level in the web address goes to the Games Directory

### Loading state
- [ ] Not applicable: pictures and Word Lists ship inside the app

### Animation
- [ ] Only the existing screen fade; instant with reduced motion

### Docs
- [ ] app.md: Word Mix is in the vision, domain model, core features and design sources, and out of scope reads "Any game other than Block Swap, Garden Maze and Word Mix"
- [ ] app.md: says that Word Mix suits children who are starting to read, and that Hint keeps others from getting stuck
- [ ] ux.md: Word Mix screens, colors and motion are added
- [ ] frontend.md: folder tree is up to date

### Technical
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
- Task 007 — Garden Maze: Play (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Read all 300 words and strike any you do not want
- [ ] Compare the directory and Word Mix's Game Details with the mockup
- [ ] Check that the other two games look the same as before

## Notes

**Decided by the developer on 2026-12-23**
- Word Mix joins the scope, as two tasks.
- 100 Words per level, stored in the app. The mockup has 5 per level.
- No picture clue for the Word, as in the mockup.

**Proposed, to confirm in review**
- 5 random Words per play, as in the mockup's "1/5" count, and a random Mix. The mockup's Words and Mixes are fixed.
- Phones keep two columns in the Games Directory, as decided in Task 006. The mockup shows one. The third card sits alone in the second row.
- How to play is text only, as in the mockup.

**From the mockup**
- Card: "Put the letters back in order." Details: "The letters of a word got mixed up! Tap them in the right order to put the word back together."
- Picture background #B93A2B. Level buttons: selected #8C2519 with white text; unselected #FBE9E5 with #8C2519 text.
- To read the export: decode the `__bundler/manifest` JSON of game-3.html, then the manifest of each nested page. The game picture is an SVG file, with its letters already drawn as paths.
- The mockup's code has working rules for placing, taking back, solving and hints.

**Implementation**
- Until Task 009, `WordMixPlay` is a plain screen with a working Stop button.
- Save 1 for a finished level, as in Garden Maze, so the save format and its version stay the same.
- Check the Word Lists and rules with a temporary script. Do not add automated tests.
- No new packages are needed.
