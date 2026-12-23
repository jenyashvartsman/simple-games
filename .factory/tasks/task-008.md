# Task 008 — Word Mix: Art and Rules

## Objective
Add Word Mix as the third game, up to the point of playing it: its scope and rules in the docs, its picture, 100 words per level, the word rules, its Game Details, and its card in the Games Directory. Task 009 makes it playable.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/frontend.md — the Game contract and "Adding a game"
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md — the save format does not change
- [x] Check mockups/word-mix.html (open in a browser)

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
- [x] The Games Directory shows Block Swap, Garden Maze, then Word Mix, in the existing grid: 2 columns on phones, 3 on wide windows
- [x] All three cards are readable and nothing is cut off at 320, 390, 700 and 1280 wide
- [x] Word Mix's Game Details matches the mockup at 390 and 1280 wide: picture, text, three level buttons in one row ("Easy" over "3 letters"), and red level colors
- [x] Level ids are `easy`, `medium` and `hard`; the game id is `word-mix`
- [x] The game picture matches the mockup art
- [x] The other two games look and work the same as before
- [x] The shell contains no Word Mix names or rules

### Word Lists
- [x] Each level has exactly 100 different Words, all A–Z capitals, of exactly 3, 5 and 7 letters
- [x] The 15 mockup words are included
- [x] Every Word is one a child knows, in American spelling: no names, brands, or rude, scary or violent words
- [x] No Word's letters also spell another common word (such as CAT and ACT), so a correct answer is never called wrong

### Rules
- [x] A Play Session has 5 different Words, and they vary from one time to the next
- [x] A Mix has exactly the Letters of its Word and never spells it
- [x] Repeated Letters work in either order
- [x] From any arrangement, repeated Hints solve the Word

### Empty state
- [x] Not applicable: a level always has Words. With nothing finished, the buttons show no stars

### Error state
- [x] An unknown Word Mix level in the web address goes to the Games Directory

### Loading state
- [x] Not applicable: pictures and Word Lists ship inside the app

### Animation
- [x] Only the existing screen fade; instant with reduced motion

### Docs
- [x] app.md: Word Mix is in the vision, domain model, core features and design sources, and out of scope reads "Any game other than Block Swap, Garden Maze and Word Mix"
- [x] app.md: says that Word Mix suits children who are starting to read, and that Hint keeps others from getting stuck
- [x] ux.md: Word Mix screens, colors and motion are added
- [x] frontend.md: folder tree is up to date

### Technical
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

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
- To read the export: decode the `__bundler/manifest` JSON of word-mix.html, then the manifest of each nested page. The game picture is an SVG file, with its letters already drawn as paths.
- The mockup's code has working rules for placing, taking back, solving and hints.

**Implementation**
- Until Task 009, `WordMixPlay` is a plain screen with a working Stop button.
- Save 1 for a finished level, as in Garden Maze, so the save format and its version stay the same.
- Check the Word Lists and rules with a temporary script. Do not add automated tests.
- No new packages are needed.

**Completed 2026-12-23.**

Decisions:
- A Place holds the position of a Letter in the Mix, not the Letter itself, so the two As of PANDA can be told apart. `mixLetters` returns the Word, its Mix and its empty Places together, ready to play.
- Added `logic/inRandomOrder.ts`, which is not in the scope table. `pickWords` and `mixLetters` both need it.
- The shell and the Game contract needed no change.
- CLAUDE.md no longer lists each game, at the developer's request. It points to app.md, so a new game does not change it.
- As in Garden Maze, shared sizes stay as they are, so the Start button and level buttons differ from the mockup by a few pixels.

Word Lists: compared with the spell-checker dictionary on this computer. All 300 Words are in it. Seven first choices were replaced because of another word with the same Letters, such as SHELL (HELLS) and VAN (NAV). The matches that are left are rare words, abbreviations or slang, such as CAMEL (MACLE), MAT (ATM) and BIG (GIB). Whether a word is common, and right for a child, is a judgment: please read the lists.

The rules were checked with a temporary script: 5,000 Play Sessions per level, and 100 random arrangements of every Word, each solved by Hints alone. The Game Details of the other two games are pixel-identical before and after at 320, 390, 700 and 1280 wide, and both open for play. Checked in Chrome only, with reduced motion on, not on Android or iPhone. No animation was added, so the existing fade was not watched again.
