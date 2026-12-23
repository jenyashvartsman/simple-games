# Task 012 — Finish the Picture: Art and Rules

## Objective
Add Finish the Picture as the fifth game, up to the point of playing it: its scope and rules in the docs, its picture, three levels with nine Pictures, the drawing and star rules, its Game Details, and its card in the Games Directory. Task 013 makes it playable.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/architecture.md
- [x] Read .factory/docs/frontend.md — the Game contract and "Adding a game"
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md — the save format does not change
- [x] Check mockups/finish-the-picture.html (open in a browser)

### Finish the Picture rules
To be added to app.md in this task.

- A **Picture** is the same on both sides of a **Middle Line**. Its left half is already drawn and colored. The child draws the right half, the **Missing Half**.
- The Picture is on a square **Sheet**, 400 by 400, with the Middle Line at 200.
- There are three levels with three Pictures each, always in the same order. They differ in the **Guide**, the help shown on the Missing Half:

| Level | Guide | Pictures |
|---|---|---|
| Easy | A dotted line to follow | Heart, house, tree |
| Medium | A few dots to join | Butterfly, rocket, cat |
| Hard | None | Owl, robot, castle |

- A **Line** is what the child draws without lifting the finger. A Picture can have any number of Lines.
- Lines stay on the Missing Half. A Line can start up to 20 left of the Middle Line, and is moved onto it. Touching further left does nothing.
- **Undo** takes back the last Line, as often as the child likes. **Done** finishes the Picture. Both need at least one Line.
- A finished Picture gets **Stars**. The app compares the Lines with the outline of the Missing Half; two points match when they are less than 20 apart.
  - 3 Stars: at least 80% of the outline is drawn, and at least 60% of what is drawn is on it
  - 2 Stars: at least 50% of the outline is drawn
  - 1 Star: anything else. There is no wrong drawing
- When the Picture is finished, its right half is colored in and its face and other **Details** appear. The child's own Lines stay.
- **Draw it again** clears the Lines of the same Picture. The best Stars for it count.
- The level is **finished** when all 3 Pictures are finished. Its Result is the total of Stars, from 3 to 9; more is better.
- Drawings are never saved. They are gone when the child moves on.

## Scope

| Action | File |
|--------|------|
| Create | src/games/finish-the-picture/ — finishThePictureGame, finishThePictureText, finishThePictureLevels, finishThePictureColors |
| Create | src/games/finish-the-picture/logic/ — drawing.types, startLine, extendLine, findOutlinePoints, countStars |
| Create | src/games/finish-the-picture/pictures/ — picture.types and one file per Picture |
| Create | src/games/finish-the-picture/components/ — FinishThePicturePicture, FinishThePictureHowToPlay, FinishThePicturePlay (temporary) |
| Modify | src/games/gamesDirectory.ts |
| Modify | src/screens/games-directory/GamesDirectoryScreen.tsx — 3 columns on all wide windows |
| Modify | src/shared/theme/theme.ts and .factory/ux/theme.ts — the width for 4 cards is no longer needed |
| Update | .factory/docs/app.md, ux.md, frontend.md, database.md, README.md |

## Acceptance Criteria

### Functional (happy path)
- [x] The Games Directory shows Finish the Picture after the other four: 2 columns on phones, 3 from 700 wide, so five cards are in rows of three and two
- [x] All cards are readable and nothing is cut off at 320, 390, 700 and 1280 wide
- [x] Game Details matches the mockup at 390 and 1280 wide: picture, text, three level buttons in one row ("Easy" over "dotted line"), and plum level colors
- [x] The game id is `finish-the-picture`; level ids are `easy`, `medium` and `hard`
- [x] The game picture matches the mockup art
- [x] The Game Details of the other four games look the same as before
- [x] The shell contains no Finish the Picture names or rules

### Rules
- [x] For all nine Pictures, drawing exactly along the Missing Half gets 3 Stars, half of it gets 2, one dot gets 1, and scribbling over the whole half gets fewer than 3
- [x] The Stars are the same as the mockup's own code gives for the same Lines, except close to a limit
- [x] Lines never leave the Missing Half, and a Line that starts more than 20 left of the Middle Line is refused

### Empty state
- [x] Not applicable: a level always has Pictures. With nothing finished, the buttons show no stars

### Error state
- [x] An unknown Finish the Picture level in the web address goes to the Games Directory

### Loading state
- [x] Not applicable: the Pictures ship inside the app

### Animation
- [x] Only the existing screen fade; instant with reduced motion

### Docs
- [x] app.md: vision, target user, journey, domain model, core features, out of scope and design sources include Finish the Picture
- [x] ux.md: Finish the Picture screens, colors, motion, accessibility, and the 3-column grid
- [x] frontend.md: folder tree and state. README.md: summary and features

### Technical
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 011 — Make the Number: Play (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Compare the directory and Finish the Picture's Game Details with the mockup
- [ ] Is the 3-column directory better than 4 on your screen?
- [ ] Check that the other four games look the same as before

## Notes

**Differences from the mockup, confirmed by the developer on 2026-12-23**
- The best total of Stars is saved and shown on the level button, such as "★ 8". The mockup saves nothing.
- Drawing a Picture again never lowers its Stars.
- Three fixed Pictures per level for now, as in the mockup, although the other games are random. More can be added later.

**From the mockup**
- Card: "Draw the missing half." Details: "Half of the picture is missing! Draw the other side to match." Level details: "dotted line", "a few dots", "no help".
- Picture label: "A butterfly with one half colored in and the other half a dotted line, with a pencil drawing it". Picture background #9A2A74.
- Level buttons: selected #6B1850 with white text; unselected #F9E6F2 with #6B1850 text.
- The directory has 3 columns at 1280 wide. The app has had 4 from 1100 wide since Task 010, which would leave one card alone in the second row.
- The mockup's code has the star rule and the shapes, colors, dots and Details of all nine Pictures.

**Implementation**
- A Picture's right half is its left half mirrored, so only the left outline is stored. Work out the points to compare from it.
- `logic/` gets outlines and Lines only, never the art.
- Until Task 013, `FinishThePicturePlay` is a plain screen with a working Stop button.
- Check the rules with a temporary script. Do not add automated tests.
- No new packages are needed.

**Completed 2026-12-23.**

Decisions:
- The points to compare are spread evenly along each outline. The mockup's own points are uneven, which gives some parts more weight. In 3,636 random drawings, 97.6% got the same Stars as in the mockup's code. In the others, a share was within about 5 points of a limit.
- The castle's flag is not mirrored, and its door has no line at the bottom, both as in the mockup.
- The label is "Half of an owl". The mockup says "a owl".
- The directory has 3 columns from 700 wide, so `fourCardsMinWidth` is gone.
- The app title and Start button keep their shared sizes, as in the other games.

The rules were checked with a temporary script. The Game Details of the other four games are pixel-identical before and after at 320, 390, 700 and 1280 wide. Checked in Chrome only, on the exported web build with reduced motion on, not on Android or iPhone.
