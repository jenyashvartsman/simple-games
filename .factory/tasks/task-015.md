# Task 015 — Connect the Dots: Art and Rules

## Objective
Add Connect the Dots as the sixth game, up to the point of playing it: its scope and rules in the docs, its picture, three levels with the mockup's nine Hidden Pictures, the joining rules, its Game Details, and its card in the Games Directory. Task 016 makes it playable, and Task 017 adds more pictures.

## Context

- [x] Read .factory/docs/app.md
- [x] Read .factory/docs/architecture.md
- [x] Read .factory/docs/frontend.md — the Game contract and "Adding a game"
- [x] Read .factory/docs/ux.md
- [x] Read .factory/docs/database.md — the save format does not change
- [x] Check mockups/connect-the-dots.html (open in a browser)

### Connect the Dots rules
To be added to app.md in this task.

- A **Hidden Picture** is an outline made of numbered **Dots**. The child joins the Dots in order, starting at 1, to find out what it is.
- The Dots are on a square **Sheet**, 400 by 400. Each Dot has its **Number** next to it.
- There are three levels: Easy has 10 Dots, Medium 20 and Hard 40.
- The **Next Dot** is the one after the last Dot joined. Only the Next Dot can be **joined**. Joining it draws a straight line to it from the Dot before.
- The child can tap the Dots one by one, or draw through them without lifting the finger. Both can be mixed.
  - A tap means the closest Dot less than 28 away.
  - A finger that is drawing joins the Next Dot when that is the closest Dot, less than 18 away. Other Dots on the way are ignored.
- Tapping a later Dot joins nothing. The child is told which Number it was and which to look for, and that Number turns red until the Next Dot is joined. There is no penalty. Tapping a joined Dot, or an empty place, does nothing.
- The Next Dot **glows** at Easy. At Medium and Hard it glows after a **Hint**, until it is joined. Hints are unlimited and free.
- When the last Dot is joined, the outline closes by itself and the Hidden Picture is **found**: it is colored in, and the child is told what it is. Until then nothing gives away its name.
- **Do it again** starts the same Hidden Picture over.
- A Play Session is 3 different Hidden Pictures, picked at random from the level's own.
- The level is **finished** when all 3 are found. There is nothing to measure.
- Opening a level and **Play again** both pick new Hidden Pictures.

## Scope

| Action | File |
|--------|------|
| Create | src/games/connect-the-dots/ — connectTheDotsGame, connectTheDotsText, connectTheDotsLevels, connectTheDotsColors |
| Create | src/games/connect-the-dots/logic/ — dot.types, findClosestDot, tapDot, drawToPoint, pickHiddenPictures |
| Create | src/games/connect-the-dots/hidden-pictures/ — hiddenPicture.types and one file per Hidden Picture: star, fish, ice cream, duck, whale, mushroom, dinosaur, elephant, octopus |
| Create | src/games/connect-the-dots/components/ — ConnectTheDotsPicture, ConnectTheDotsHowToPlay, ConnectTheDotsPlay (temporary) |
| Move | src/games/finish-the-picture/pictures/ Eye, Stroke and Mirrored to src/shared/art/, now used by two games; only imports change in Finish the Picture |
| Modify | src/games/gamesDirectory.ts |
| Update | .factory/docs/app.md, ux.md, frontend.md, README.md |

## Acceptance Criteria

### Functional (happy path)
- [x] The Games Directory shows Connect the Dots as the sixth card: 2 columns on phones, 3 from 700 wide
- [x] All cards are readable and nothing is cut off at 320, 390, 700 and 1280 wide
- [x] Game Details matches the mockup at 390 and 1280 wide: picture, text, three level buttons in one row ("Easy" over "10 dots"), and teal level colors
- [x] The game id is `connect-the-dots`; level ids are `easy`, `medium` and `hard`
- [x] The game picture matches the mockup art
- [x] The Game Details of the other five games look the same as before
- [x] The shell contains no Connect the Dots names or rules

### Rules
- [x] Every Hidden Picture has exactly 10, 20 or 40 Dots for its level, in the same places as in the mockup
- [x] Every Hidden Picture can be finished by tapping its Dots in order, and by one line drawn through them
- [x] For random taps and lines, the same Dots are joined as by the mockup's own code
- [x] A later Dot is never joined, and a tap on it reports its Number

### Empty state
- [x] Not applicable: a level always has Hidden Pictures. With nothing finished, the buttons show no stars

### Error state
- [x] An unknown Connect the Dots level in the web address goes to the Games Directory

### Loading state
- [x] Not applicable: the art ships inside the app

### Animation
- [x] Only the existing screen fade; instant with reduced motion

### Docs
- [x] app.md: vision, target user, journey, domain model, core features, out of scope and design sources include Connect the Dots
- [x] ux.md: Connect the Dots screens, colors, motion and accessibility
- [x] frontend.md: folder tree and state. README.md: summary and features

### Technical
- [x] Type check passes
- [x] Build succeeds
- [x] Lint passes

## Dependencies
- Task 014 — Finish the Picture: More Pictures (done)

## Developer Review (optional — do after the AI cycle completes)
- [ ] Compare the directory and Connect the Dots' Game Details with the mockup
- [ ] Check that Finish the Picture still looks and plays the same

## Notes

**From the mockup**
- Card: "Join the numbers in order." Details: "A picture is hiding in the dots! Join the numbers in order to find it." Level details: "10 dots", "20 dots", "40 dots".
- Picture label: "Numbered dots half joined by a line that is turning into a fish". Picture background #0B7A75.
- Level buttons: selected #064B48 with white text; unselected #DDF3F1 with #064B48 text.
- The mockup's code has the joining rules, and the Dots, the places of their Numbers, and the art of all nine Hidden Pictures.

**Differences from the mockup, confirmed by the developer on 2026-12-24**
- The 3 Hidden Pictures are picked at random. The mockup always shows the same 3 in the same order. Until Task 017 there are only 3 per level, so only their order changes.
- A finished level shows a star, as in Word Mix. The mockup saves nothing.

**Implementation**
- The numbers in the game picture are shapes in the mockup, so they look the same everywhere. Keep them as shapes.
- Until Task 016, `ConnectTheDotsPlay` is a plain screen with a working Stop button.
- Check the rules with a temporary script. Do not add automated tests.
- No new packages are needed.

**Completed 2026-12-24.**

- The rules are split into `tapDot`, `drawThroughDots`, `joinNextDot` and `isPictureFound`, which share a small `JoinedDots` state.
- In 15,246 random taps and drawn lines over all nine Hidden Pictures, a temporary script joined the same Dots and found the same wrong ones as the mockup's own code.
- The Game Details of the other five games are the same before and after at 320, 390, 700 and 1280 wide, apart from rendering noise: at most 16 pixels per page, by at most 3 of 255.
- The 400 by 400 size moved to `src/shared/art/sheetSize.ts`, because `Mirrored` needs it.
- At 320×568 Game Details scrolls to reach Start, as in the other games.

Checked in Chrome only, on the exported web build with reduced motion on, not on Android or iPhone.
