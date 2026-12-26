# Task 032 — Word Mix and Make the Number: Bigger Tiles

## Objective
Move the two tile games to the full-screen layout. The tiles to pick from become much larger and may take two rows on phones, and Hint becomes a round button in the top bar.

## Context

- [x] Read .factory/docs/app.md — always
- [x] Read .factory/docs/frontend.md — file structure, Buttons and drag
- [x] Read .factory/docs/ux.md — both games and Accessibility
- [x] Look at mockups/word-mix.html and mockups/make-the-number.html in a browser

## Scope

| Action | File |
|--------|------|
| Modify | src/games/word-mix/components/: useWordMixLayout, WordMixPlay, WordPlaces, LetterMix, LetterTile, LetterFace, PlayingPanel, SolvedPanel |
| Modify | src/games/make-the-number/components/: useMakeTheNumberLayout, MakeTheNumberPlay, Target, AnswerRow, NumberTiles, NumberTile, SignButtons, SignButton, PlayingPanel, SolvedPanel |
| Update | .factory/docs/ux.md, .factory/docs/app.md (Design Sources), .factory/docs/frontend.md |

| Largest size | Tall | Wide |
|---|---|---|
| Word Mix, Places with 3 / 5 / 7 Letters | 116 / 66 / 45 | 21% / 16.5% / 12.2% of the width, at most 29% of the height |
| Word Mix, Letters in the Mix | 172 / 114 / 84, in rows | The same as the Places |
| Make the Number, Target | 116 | 17% of the height |
| Make the Number, Numbers in the Answer | 82 | 17% / 14.4% / 11.6% of the width with 3 / 4 / 5 Numbers, at most 20% of the height |
| Make the Number, Numbers to pick, 4 / 5 / 6 | 138 / 108 / 102, in rows | 14% of the width, at most 19% of the height |
| Make the Number, Signs to pick | 76 | 9% of the width, at most 12% of the height |

- "Make" is always in front of the Target. The count is next to the level in Word Mix and below it in Make the Number.

## Acceptance Criteria

- [x] At 390×844 and 1280×800 both match their mockups for all levels, wrong and solved, apart from the differences in Notes
- [x] Tiles are larger than before at 390×844, 768×1024, 1280×800 and 1920×1080, and no smaller at 320×568 and 568×320
- [x] Everything fits without scrolling at all of those sizes, for all levels, playing and solved
- [x] A Letter or Number dragged from a large tile to a smaller Place lands where it is dropped, also from the second row
- [x] Tapping, keyboard focus, Hint, the shake and announcements work as before
- [x] Shared components and layout values that nothing uses any more are removed
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Empty, Error, Loading and Animation
- No change.

## Dependencies
- Task 031 — Hanoi Tower: Bigger Stand (the round Hint button)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Play Word Mix Hard and Make the Number Master on a real phone

## Notes
Differences from the mockups:
- Dragging is kept, so the messages stay "Drag or tap the letters into order." and similar.
- Levels of Make the Number keep their names, Easy to Master.
- "Play again" stays below Next after the last Word or Puzzle.

What was built:
- `useWideLayout` stays: the directory, Details and About use it. Removed: `GameTopBar`, `PanelButton`, and the old board and game widths in `theme.ts`.
- On tall windows the sizes grow with the width, so tablets have larger tiles too.
- Difference from the mockup: on wide windows below 480 high, the message is next to the Target and the Signs next to the Numbers. In one column the Signs would be about 33 px.
- New: a dragged tile shrinks to the size of the Place it is over. At its full size it hid the Place on phones.
- Tile sizes were compared with the old layout for all levels at eight sizes. All are larger, or the same at 320×568 and 568×320. Only the Target text is smaller on those two.
- Checked in Chrome only: all levels at eight sizes, and whole Play Sessions of five at 390×844, 320×568, 768×1024, 1280×800 and 568×320, with dragging from both rows, dragging out, tapping and Hint. Placing by keyboard, with focus moving on, was tried in both games. The other five games were played again after the last change to the shared parts.
- Not checked: fingers, screen readers, very large text, and Android and iPhone, beyond that they build.
