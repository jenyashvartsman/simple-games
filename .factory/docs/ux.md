# UX Design — Simple Games

## Design Language
Bright, chunky and playful, like a box of toy blocks. Big rounded shapes, flat strong colors, and smiling blocks with faces. Each screen has very few things to tap, and all of them are large. Pictures and icons carry the meaning so a child who cannot read can still play.

## Theme
One light theme, no dark mode. The Game screen has a dark purple background to focus attention on the board; it looks the same whatever the device setting.

## Responsive Strategy
Fully responsive, based on window width, not device type.

| Window width | Layout |
|---|---|
| Below 700 | Stacked: picture or board on top, text and buttons below |
| 700 and up | Side by side: picture or board on the left, text and buttons on the right |

The Game screen depends on the shape of the window instead: see Game Layout below.

- Page content is at most 1240 wide. The Game screen has no such limit.
- Both orientations work. Respect safe areas (notches, home indicator).
- If a screen is too short for its content, it scrolls. The board itself always fits fully on screen.

## Libraries

| Concern | Choice |
|---------|--------|
| UI components | None — custom components |
| Animation | `react-native-reanimated` |
| Vector art | `react-native-svg` |
| Data visualization | None |

## Core Screens

1. **Games Directory** — "Pick a game" on yellow, with one large picture card per game and an About button
2. **Game Details** — game picture, how to play with a visual example, level buttons with best results, and Start
3. **Game** — full-screen play area with a Stop button and a game status at the top; includes the solved state
4. **About** — for grown-ups: no ads, no sign-up, plays offline, contact email and version

### Games Directory
- The mockups show two layouts: one large feature card (`block-swap.html`) and a card grid (`app-shell.html`). Use the feature card while there is one game, and the grid from two games up.
- Grid: 2 columns on phones, 3 on wide windows.

### Game Details
- Back button at the top left, over the picture.
- How to play: "Swap two blocks that touch. You win when the colors line up in:" followed by small Rows and Columns example boards.
- Block Swap has 8 level buttons in 4 columns, 3×3 to 10×10. The last level picked is selected; on a first visit, the first level is.
- **Best result:** a finished level shows a small star and its best move count under the level name. Unfinished levels show only the name. This is not in the mockups.
- Start is the largest button on the screen.
- **Garden Maze:** how to play is text only, because the picture already shows the mouse, the arrows and the cheese. Three level buttons in one row, 72 tall, with the size as a smaller second line, such as "Easy" over "5×6". It is the size for the shape of the window: see app.md. A finished level shows a star and no number.
- **Word Mix:** how to play is text only, because the picture already shows a letter going into its place. The level buttons are as in Garden Maze, with "Easy" over "3 letters".
- **Make the Number:** how to play is text only, and says what the selected level needs, such as "Use four numbers and three signs to make the big number at the top." Five level buttons in rows of three and two, with "Easy" over "+". The mockup has one row, numbered 1 to 5.
- **Finish the Picture:** how to play is text only, because the picture already shows a half being drawn. The level buttons are as in Garden Maze, with "Easy" over "dotted line". A finished level shows a star and the best total of Stars, such as 8 of 9.
- **Connect the Dots:** how to play is text only, because the picture already shows dots being joined. The level buttons are as in Garden Maze, with "Easy" over "10 dots". A finished level shows a star and no number.
- **Hanoi Tower:** how to play is text only, because the picture already shows a ring on its way to the star. The level buttons are as in Garden Maze, with "Easy" over "3 rings". A finished level shows a star and the fewest Moves so far.
- **Brick Breaker:** how to play is text only, because the picture already shows the Ball and the Paddle. The level buttons are as in Garden Maze, with "Easy" over "slow ball". A finished level shows a star and no number.
- **Space Fighter:** how to play is text only, because the picture already shows the Ship zapping Aliens. The level buttons are as in Garden Maze, with "Easy" over "calm aliens". A finished level shows a star and no number.

### Game Layout
The play area fills the screen, and everything else takes as little room as it can.

| | Tall: height at least the width | Wide: width more than the height |
|---|---|---|
| Top bar | Stop (X) on the left, status in the center | At the top of the panel: status on the left, Stop on the right |
| Play area | Full width, at most 1.2 times as high as wide | Full height, everything beside the panel |
| Message | Above the play area, centered | In the middle of the panel, on the left |
| Buttons | Below the play area | At the bottom of the panel |
| Space around | 16 above, 8 beside, 12 below | 2% of the width, from 16 to 28 |
| Title / text | 38, up to 44 on tablets / 21 | 3.8% of the width, from 36 to 54 / 21 |
| Buttons during play / Next | 64 / 68 high | 80 / 68 high |

- The panel is 24% of the width, from 250 to 330, unless a game says otherwise.
- The status is the level name, with a count such as "1/3" next to it if the game has one. It has no background.
- The play area stays still when the message or the buttons change, also at the end of a level.
- Below 700 high on tall windows and 480 on wide ones, texts, buttons and spaces shrink. Everything fits without scrolling from 320×568 and 568×320 up, unless the device uses very large text.
- Below 600 high on tall windows, a message may leave out its text and keep its title.
- Block Swap, Garden Maze, Finish the Picture and Connect the Dots are placed this way. Hanoi Tower, Word Mix, Make the Number, Brick Breaker and Space Fighter have the same sizes, but one column on every window: the top bar is above everything, and Hint is a round button with a light bulb in it.

### Game (Block Swap)
- Status: "Moves N".
- Playing: a title that says what to do, "Make every row one color, or every column." and Start over.
  - Nothing picked: "Drag or tap a block." The mockup has tapping only.
  - A block picked: "Now tap a block that touches it."
- A picked or dragged block grows to 106%. Blocks it cannot swap with fade to 35%.
- A dragged block follows the finger to the touching block, and no further. Past halfway, the other block moves over, to show what letting go does.
- Solved: "You did it!", "Solved in N moves" ("1 move" for one), a large "Next: 4×4" button and a "Play again" button. After 10×10, the large button is "All games".
- The mockup labels the second button "Play this one again". It is shortened because it deals a new shuffle.
- No celebration effect and no sound in v1.
- The Board fills the play area. On wide windows it is at most 1.28 times the window height minus 60 wide, and the panel gets the rest, at least 250.
- Blocks are as high and wide as their place on the Board, so they are not square. The face of a Block keeps its shape.

| | 3×3 and 4×4 | 5×5 | 6×6 and 7×7 | 8×8 and up |
|---|---|---|---|---|
| Tall: Board corners, Block corners | 32, 24 | 22, 14 | 22, 14 | 18, 10 |
| Tall: gap around a Block, bottom edge | 6, 8 | 6, 8 | 2, 5 | 2, 5 |
| Wide: Board corners, Block corners | 38, 30 | 38, 30 | 26, 18 | 26, 18 |
| Wide: gap around a Block, bottom edge | 6, 10 | 6, 10 | 4, 6 | 4, 6 |

The Board has a padding of 5 on tall windows and 8 on wide ones. Corners and edges shrink on small Blocks.

### Game (Garden Maze)
- Uses the Game Layout. Status: the level name.
- Playing: "Find the cheese.", "Tap an arrow to move the mouse." and Start over. There is no hint and no step count.
- Arrows show the ways out that have not been visited. Visited Squares have a dot, and untried ways fade into the dark.
- A tap anywhere on the Maze steps toward that side, so small Squares are easy to hit. A tap toward a Wall, or on the Mouse, does nothing.
- Visited Squares have no arrow, but can be tapped when the Mouse is next to them.
- The Cheese is hidden until the Mouse reaches it. The way to it has an arrow and a label like any other. Once found, it is shown in front of the Mouse. In the mockup it is always visible.
- Finished: the whole Maze lights up, with "You found it!", a large "Next: Medium" button and a "Play again" button. After Hard, the large button is "All games". The mockup labels the second button "Play this one again".
- The Maze fills the play area, which has the same limits as in Block Swap. Squares may be up to 1.25 times as long as they are wide; if that is not enough, the Maze is smaller. The Mouse, the Cheese and the arrows are never stretched.
- Its hedge frame has padding 10 and corner radius 28, or 16 and 36 on wide windows.
- A Maze keeps its shape when the window turns, and is drawn as large as fits.

### Game (Word Mix)
- Top bar: Stop (X) on the left, the level name and the word count in the center, such as "Easy 1/5", and a round Hint button on the right until the Word is solved.
- Two rows of square Letter tiles: the Places on top, the Mix below. An empty Place has a dashed outline. A Letter that has been used leaves a faded gap in the Mix.
- Playing: "Drag or tap the letters into order." The mockup has tapping only.
- A dragged Letter follows the finger in front of everything, with a shadow, and leaves a faded copy behind. The Place it would go into has a yellow edge. Over a Place, the Letter is as small as the Place, so it does not hide it. It goes in as soon as the two touch.
- There is no picture clue and no Start over.
- All Places full but wrong: the row of Places shakes, with "Not quite! Move or tap a letter."
- Solved: the tiles turn green, with "You got it!" and a large "Next word" button. After the fifth Word it is "Next: Medium", or "All games" after Hard, with a smaller "Play again" button. The mockup has only one button.
- Largest tiles with 3, 5 or 7 Letters:

| | Tall, in a content width of 374 | Wide |
|---|---|---|
| Places | 116, 68 or 46, gap 8 | 21%, 16.5% or 12.2% of the width, at most 29% of the height, gap 12 |
| Mix | 172, 114 or 84, gap 10, with 2, 3 or 4 in a row | As the Places, in one row |

- On tall windows the sizes grow and shrink with the width. All tiles shrink if the window is too short for them.
- The gap beside a Letter can be tapped too.
- Stopping before the fifth Word saves nothing. The next visit starts at word 1 with new Words.

### Game (Make the Number)
- Top bar as in Word Mix, with the count below the level name.
- From top to bottom: "Make" in front of the Target, the Answer, the Numbers, the Signs and a message. Easy has no row of Signs. There is no Start over.
- Places have a dashed outline: square for a Number, round for a Sign. A Number that has been used leaves a faded gap.
- Playing: "Drag or tap three numbers and two signs." The mockup has tapping only.
- A dragged Number or Sign follows the finger in front of everything, with a shadow, and leaves a faded copy behind. A Sign to pick from stays as it is. Places work as in Word Mix: a yellow edge, and what is over them is as small as they are.
- Full but wrong: the Answer shakes, with "That makes 19. Try changing it." If working from left to right gives something else, it is "× goes first. That makes 19." A total below zero reads "less than 0".
- Solved: the Numbers turn green, with "You made 50!" and a large "Next number" button. After the fifth Puzzle it is "Next: Medium", or "All games" after Master, with a smaller "Play again" button. The mockup has only one button.
- Stopping before the fifth Puzzle saves nothing.
- Largest sizes:

| | Tall, in a content width of 374 | Wide |
|---|---|---|
| Target text | 116 | 17% of the height |
| Answer Numbers | 82, three in a row | 17%, 14.4% or 11.6% of the width with 3, 4 or 5, at most 20% of the height |
| Answer Signs | 55% of the Numbers | 55% of the Numbers |
| Numbers to pick | 138, 108 or 102 with 4, 5 or 6, in two rows | 14% of the width, at most 19% of the height |
| Signs to pick | 76 | 9% of the width, at most 12% of the height |

- On tall windows below 700 high, the Numbers to pick give up the most, so that the Answer and the Signs stay easy to tap. On wide windows below 480 high, the message is next to the Target, and the Signs next to the Numbers.
- The gaps beside Numbers and Signs can be tapped too.

### Game (Finish the Picture)
- Top bar as in Word Mix: Stop, the level name and the count, such as "1/3".
- Uses the Game Layout. White paper fills the play area, with corner radius 30, or 40 on wide windows. The Sheet is a square in the middle of the paper, as large as fits, with no visible edge. The left half of the Picture is drawn on it, next to a dashed Middle Line. The Guide is on the right half: a dotted line at Easy, a few dots at Medium, nothing at Hard.
- A Line can start on the Sheet, or up to 20 of its 400 beside it. Outside the Sheet, it follows the finger along the edge.
- Drawing: "Draw the other half", a short instruction such as "Follow the dotted line.", and two buttons, Undo and Done. They are in one row, with Done twice as wide. On wide windows Done is above Undo, except on short ones. Both are at 45% until something is drawn. There is no Start over.
- Lines are 10 thick on the Sheet's 400, in the color of the Picture. They stay on the right half.
- With a mouse, the cursor over the Sheet is a pencil that draws from its tip. The mockup has a crosshair, which is hard to see on white.
- Finished: the whole Picture is colored in under the child's Lines, its face and other Details appear, and there are 1 to 3 Stars, 56 wide or 76 on wide windows, above "Nice drawing!", "Great drawing!" or "What a match!". Below is a large "Next picture" button and a smaller "Draw it again".
- After the third Picture they are "Next: Medium", or "All games" after Hard, and "Play again". The mockup keeps "Draw it again" there.
- On short screens the Stars shrink too, down to 28.
- Stopping before the third Picture saves nothing. Drawings are never saved.

### Game (Connect the Dots)
- Top bar as in Word Mix: Stop, the level name and the count, such as "1/3".
- Uses the Game Layout. The paper and the Sheet are as in Finish the Picture. The Dots are on the Sheet, each with its Number.
- Playing: "Start at 1", then "Find number 2" and so on, with "Tap the dots in order, or draw through them." At Medium and Hard there is a Hint button, 56 high, or 72 and as wide as the panel on wide windows. There is no Start over.
- Joined Dots and the line between them have the color of the Hidden Picture, and their Numbers fade. While the child draws, the line follows the finger from the last Dot.
- The Next Dot has a yellow glow behind it: always at Easy, after a Hint at Medium and Hard.
- Wrong Dot: "That was 7. Look for 5.", and the wrong Number is red.
- Found: the picture is colored in, with "It's a duck!", a large "Next picture" button and a smaller "Do it again".
- After the third Hidden Picture they are "Next: Medium", or "All games" after Hard, and "Play again". The mockup keeps "Do it again" there.
- Below 600 high on tall windows, "Tap the dots in order, or draw through them." is left out. "That was 7. Look for 5." always shows.
- On the Sheet's 400: Dots are 12 wide, the line 7 thick, Numbers 16 high and the glow 36 wide.
- Stopping before the third Hidden Picture saves nothing.

### Game (Hanoi Tower)
- Top bar on all windows: Stop (X) on the left, "Moves N" in the center, and two round buttons on the right: Hint, a yellow light bulb, and Start over, a white round arrow. They go once the Tower is moved. The mockup shows the level name instead of the Moves, and keeps Start over at the end.
- On tall windows the title and message are above the Stand, and the result and buttons below it when the Tower is moved. On wide windows the Stand fills everything below the top bar, with the title and message on it at the top. When the Tower is moved it gets lower, with the result below it on the left and the buttons on the right.
- The **Stand** is a dark panel with three Pegs on a base. A star on the base marks the Star Peg. Each Ring has its own color and size, and a face.
- Playing: "Move the tower to the star", and a message.
  - Nothing picked up: "Drag the top ring to another peg."
  - A Ring picked up with a tap: "Now tap another peg."
  - After a Hint: "Drag the ring with the white edge to the bright peg."
  - A Ring that did not fit: "Too big! It needs a bigger ring under it."
- A dragged Ring follows the finger, with a shadow. A Ring picked up with a tap waits above its Peg. The Pegs it can go on light up, and the one under a dragged Ring is brighter. No lifted Ring goes high enough to cover the message.
- A touch anywhere on a third of the Stand means the Peg in it, so small Rings are easy to hit.
- Moved: "You did it!", "15 moves. That’s the fewest possible!" or "18 moves. Can you do it in 15?", a large "Next: Medium" button and a smaller "Play again". After Hard, the large button is "All games". The mockup has "Do it again" and, after Hard, "Play again".
- In percent of the Stand, with 3, 4 or 5 Rings:

| | Tall | Wide |
|---|---|---|
| Ring height | 11.5, 11 or 10.5 | 15, 13 or 11.2 |
| Ring width | 18 to 30.5 | 15 to 30.5 |
| Pegs, at 18, 50 and 82 across | 71 high, 3.2 wide | 68 high or up to the message, 22 px wide |

- The Stand is at most 1.2 times as high as wide on tall windows. It has corner radius 28, or 36 on wide windows.

### Game (Brick Breaker)
- Top bar on all windows: Stop (X) on the left, "Easy 1/3" in the center with "25 bricks to go" below it, and Start over, a round arrow, on the right until the Board is cleared.
- The Board fills everything below the top bar, with corner radius 26. It is drawn on a canvas. It stretches with the window, within limits: 0.43 to 0.75 times as wide as high on tall windows, and 1.3 to 2.4 times on wide ones. Otherwise it is in the middle.
- A finger anywhere on the Board drags the Paddle along, and letting go launches the Ball. Moving less than 6 px sideways is a tap, which does nothing. In the mockup the Paddle jumps to the finger, and a tap launches the Ball.
- The Paddle follows the mouse without a button pressed, and a click launches the Ball.
- While the Ball waits, a message is on the Board, above the Paddle. It depends on whether the device is mainly used by touch:

| When | Touch | Mouse |
|---|---|---|
| Easy and Medium | "Drag the paddle, then let go to start." | "Slide the paddle, then tap to start." |
| Hard | "Gray ones never break! Drag, then let go." | "Gray ones never break! Tap to start." |
| After a Drop | "Oops! Drag, then let go to try again." | "Oops! Tap to try again." |

- The Bricks make a Shape in its own colors, 7, 9 or 11 across on tall windows and 15, 17 or 21 on wide ones, and at most 11 or 7 high. Gaps show what is dark, such as eyes. The mockup has mostly full rows.
- Bricks have a smiling face. Gray Bricks sleep, and light up and shrink a little when hit.
- Cleared: a large Ball, "You did it!" and "You never dropped the ball!", "You dropped the ball once." or "You dropped the ball 3 times." are on the Board, with a large "Next bricks" button and a smaller "Do it again".
- After the third Board they are "Next: Medium", or "All games" after Hard, and "Play again". The mockup has "Do it again" there, and "Play again" after Hard.
- Stopping before the third Board saves nothing. The next visit starts with new Shapes.
- When the window turns, the Board keeps its Bricks and is drawn as large as fits.

### Game (Space Fighter)
- Top bar as in Brick Breaker, with "16 aliens to go" below "Easy 1/3".
- The Sky fills everything below the top bar, with corner radius 26. It is drawn on a canvas, and stretches within the same limits as the Board in Brick Breaker. Small stars drift down slowly, and a dim ringed planet is in the bottom right corner.
- The Ship is steered as the Paddle in Brick Breaker. Letting go after a drag, a click or Space starts the Wave. In the mockup the Ship jumps to the finger, and a tap starts.
- Before the start, a message is in the Sky, above the Ship:

| When | Touch | Mouse |
|---|---|---|
| Plain Wave | "Drag to fly. Let go to start." | "Slide to fly. Tap to start." |
| Helmets | "Helmets take two hits! Drag, then let go." | "Helmets take two hits! Tap to start." |
| Big Alien | "Here comes the big one! Drag, then let go." | "Here comes the big one! Tap to start." |

- A Helmet is a glass ball around an Alien. The Big Alien has a yellow bar above it that gets shorter with each hit. An Alien that is hit but not gone shrinks for a moment.
- After a Bump the Ship wobbles, and then blinks for as long as nothing can bump it. With Star Power it has a yellow ring.
- The Life Bar is in the bottom left corner of the Sky, below the Ship: a red heart and 5 red parts, which turn light blue and slimmer when they are empty. The heart grows while the Ship is dizzy. It is not in the mockup.
- Worn out: a Ship on its side, "Oh no!", "Your ship needs a rest." and one large button, "Try again".
- Cleared: a large Ship, "You did it!" and "Nothing bumped your ship!", "Your ship got bumped once." or "Your ship got bumped 3 times.", with a large "Next wave" button and a smaller "Do it again".
- After the third Wave they are "Next: Medium", or "All games" after Hard, and "Play again". The mockup has "Do it again" there, and "Play again" after Hard.
- Stopping before the third Wave saves nothing. The next visit starts with new Waves.
- When the window turns, the Wave keeps its Aliens and is drawn as large as fits.

## Color & Typography

### Palette
| Token | Value | Usage |
|-------|-------|-------|
| primary | #FFD23F | Directory background, Start and Next buttons, "You did it!" |
| ink | #35193E | Text on light, selected level, About button, Game background |
| inkHover | #6B3A7A | Hovered links (web) |
| surface | #FFFFFF | Cards, Details and About backgrounds, round buttons |
| surfaceMuted | #F1ECF3 | Unselected level buttons |
| board | #54305F | Board, moves counter, Start over button |
| textOnDark | #FFFFFF | Text on ink and board |
| textMuted | #6A5272 | Contact and version text |
| about | #FF9CC6 | About header, focus ring on the Game screen |

There are no danger or success colors: v1 has no destructive actions, and winning uses `primary`.

### Garden Maze Colors
| Color | Value | Usage |
|---|---|---|
| Night | #0B2A2E | Picture and Game background |
| Hedge | #3DB070 | Frame around the Maze, and Walls |
| Ground | #0D3431 | Squares still in the dark |
| Ground dot | #2B6A5C | One in each dark Square |
| Path | #F8E2AE | Squares and Passages the child can see |
| Visited dot | #C2410C | Squares already visited |
| Start over | #1B5650 | Start over button |
| Level, selected | #1C6243, white text | Level buttons |
| Level, unselected | #E6F3EA, #1C6243 text | Level buttons |

### Word Mix Colors
| Color | Value | Usage |
|---|---|---|
| Background | #B93A2B | Picture and Game background |
| Place | #8C2519 | Empty Places, faded gaps in the Mix, Hint button |
| Place outline | #E9A79C | Dashed outline of an empty Place |
| Letter tile | #FFF4DC, #E0C692 edge | Letters, in ink |
| Solved tile | #8FE3AE, #3FA766 edge | Letters of a solved Word |
| Level, selected | #8C2519, white text | Level buttons |
| Level, unselected | #FBE9E5, #8C2519 text | Level buttons |

### Make the Number Colors
| Color | Value | Usage |
|---|---|---|
| Background | #1D5FA8 | Picture and Game background |
| Place | #123F75 | Empty Places, faded gaps, Hint button |
| Place outline | #9DC1E8 | Dashed outline of an empty Place |
| Number tile | #FFFFFF, #C3D5EA edge | Numbers, in ink |
| Solved tile | #8FE3AE, #3FA766 edge | Numbers of a solved Puzzle |
| Sign | #FFC1DB | Signs, in ink |
| Level, selected | #123F75, white text | Level buttons |
| Level, unselected | #E5EEF8, #123F75 text | Level buttons |

### Finish the Picture Colors
| Color | Value | Usage |
|---|---|---|
| Background | #9A2A74 | Picture and Game background |
| Sheet | #FFFDF8 | The paper to draw on |
| Middle Line | #E3DAE6 | Dashed line between the halves |
| Guide | #A596AD | Dotted line and dots |
| Undo | #6B1850 | Undo button |
| Star | primary, #6B1850 when empty | Stars of a finished Picture |
| Level, selected | #6B1850, white text | Level buttons |
| Level, unselected | #F9E6F2, #6B1850 text | Level buttons |

Each Picture has its own colors, in `src/games/finish-the-picture/pictures/`.

### Connect the Dots Colors
| Color | Value | Usage |
|---|---|---|
| Background | #0B7A75 | Picture and Game background |
| Sheet | #FFFDF8 | The paper with the Dots |
| Dot and Number | ink | Dots to join |
| Joined Number | #8D7F95 | Numbers of joined Dots |
| Wrong Number | #C4233B | A later Dot the child tapped |
| Glow | primary | Behind the Next Dot |
| Hint | #064B48 | Hint button |
| Level, selected | #064B48, white text | Level buttons |
| Level, unselected | #DDF3F1, #064B48 text | Level buttons |

Each Hidden Picture has its own colors, in `src/games/connect-the-dots/hidden-pictures/`.

### Hanoi Tower Colors
| Color | Value | Usage |
|---|---|---|
| Background | #4B3BB3 | Picture and Game background |
| Stand | #2E2380 | Panel with the Pegs, and the round buttons |
| Peg | #E8AE62 | Pegs |
| Base | #8A4B22 | Under the Pegs |
| Star | primary | On the base, at the Star Peg |
| Peg light | white, 12% or 30% | Pegs a Ring can go on; the one under it, or in a Hint |
| Hinted Ring | #FFFFFF | Edge around the Ring to move |
| Level, selected | #2E2380, white text | Level buttons |
| Level, unselected | #E9E6FB, #2E2380 text | Level buttons |

Rings, smallest first, face / edge: red #F0433A / #B92A22, yellow #FFD23F / #D9A514, blue #1B9AD6 / #11719F, green #3DBE6B / #27894A, pink #FF9CC6 / #D96A9C. They differ in size too, so color is never needed.

### Brick Breaker Colors
| Color | Value | Usage |
|---|---|---|
| Background | #7D5A48 | Picture and Game background |
| Board | #38261F | Behind the Bricks, and the Start over button |
| Paddle | #FFFDF8, #DDCFC5 edge | Paddle |
| Ball | primary | Ball, with a face in ink |
| Gray Brick | #A9A4B5, #7D778C edge | Bricks that never break; #D6D2DF when hit |
| Level, selected | #38261F, white text | Level buttons |
| Level, unselected | #F5EBE4, #38261F text | Level buttons |

Bricks have the same five colors as the Rings in Hanoi Tower. All colored Bricks work the same, so color is never needed.

### Space Fighter Colors
| Color | Value | Usage |
|---|---|---|
| Background | #2B3FA6 | Game background, and the empty part of the Big Alien's bar |
| Sky | #0B1240 | Picture, behind the Aliens, and the Start over button |
| Zap | primary | Zaps, the Big Alien's bar and the ring of Star Power |
| Life Bar | #F0433A, #7C8DEB and slimmer when empty | Heart and parts |
| Level, selected | #2B3FA6, white text | Level buttons |
| Level, unselected | #E3E8FC, #2B3FA6 text | Level buttons |

The five Aliens also differ in shape, and all work the same, so color is never needed. Their drawings are in `src/games/space-fighter/art/`.

Card picture backgrounds, for future games: #8FD3F7, #FF9CC6, #8FDDA8, #C3ACFF, #FFB27A, #FF938A.

### Block Colors
Each block has a face color, a darker bottom edge, and its own face.

| Order | Color | Face | Edge | Art |
|---|---|---|---|---|
| 1 | Red | #F0433A | #C22A22 | In mockup |
| 2 | Yellow | #FFD23F | #E0A800 | In mockup |
| 3 | Blue | #1B9AD6 | #0F76B3 | In mockup |
| 4 | Green | #3DBE6C | #2A9650 | Our own |
| 5 | Purple | #A585FF | #7B55D9 | In mockup |
| 6 | Pink | #FF9CC6 | #E0709F | Our own |
| 7 | Orange | #FF8A2A | #D96A10 | Our own |
| 8 | White | #FFFFFF | #D5CCDA | Our own |
| 9 | Navy | #2F4A9E | #1F3375 | Our own |
| 10 | Brown | #9A6240 | #744629 | Our own |

The mockup has other faces and shades for the "Our own" blocks. Ours were approved on 2026-12-22 and stay. Rules for faces:
- Use the same 100×100 frame, 22 corner radius and line weights as the existing art.
- Give each a clearly different expression or eye count, so blocks can be told apart without color and at 36 px.
- Dark features do not show on Navy; use white or light ones there.

### Typography
| Token | Value |
|-------|-------|
| heading | Grandstander, 700 and 800 |
| body | Nunito, 600, 700 and 800 |
| Base size | 17–19 on phones, 22 on wide windows; never below 15 |

Main sizes, phone / wide: page title 42 / 64, details title 42 / 68, win title 46 / 72, Start button 32 / 38.

### Spacing & Shape
| Token | Value |
|-------|-------|
| spaceUnit | 4 |
| radiusSm | 18 — level buttons |
| radiusMd | 28 — main buttons, panels |
| radiusLg | 36 — cards |
| radiusRound | Half the height — round and pill buttons |

## Touch Targets
- Main controls are at least 56 tall. The About and Play again buttons are 48.
- Blocks are the exception: at 10×10 on a phone they are about 36 wide. The whole cell is tappable, including the gap.

## Button Feedback
Every visible button reacts to touch, in the app shell and in every game, including new ones. A button that does not react feels broken to a child.

| Reaction | Buttons and tiles | Game cards |
|----------|-------------------|------------|
| Pressed | Shrinks to 96% | Shrinks to 98% |
| Mouse over, web only | Grows to 102% | Grows to 101% |

- Both take 120 ms, ease-out. Color changes, and a button becoming ready, fade in 150 ms.
- Only the drawing changes size. The area that can be tapped stays the same, and a tap is never delayed.
- Exempt: invisible buttons over a drawing, such as Blocks, Squares, Dots and Pegs. There the drawing has its own motion.
- `frontend.md` says how to build a button with it.

## Motion
- Block swap: 220 ms ease. Pick up and fade: 150 ms ease. A dragged block follows the finger at once.
- Garden Maze: the Mouse moves one Square in 180 ms, always along its path, also when the child taps quickly. Start over puts it back at once. Its other screens use only the fade below.
- Word Mix: the row of Places shakes for 400 ms each time the Word is wrong. Letters move at once, and a dragged one follows the finger. Its other screens use only the fade below.
- Make the Number: the Answer shakes for 400 ms each time it is wrong. Numbers and Signs move at once, and a dragged one follows the finger. Its other screens use only the fade below.
- Finish the Picture: Lines follow the finger at once. When the Picture is finished, its Details appear in 350 ms, growing slightly. Its other screens use only the fade below.
- Connect the Dots: Dots are joined at once. The glow grows and shrinks in 1100 ms each way, and the found picture appears in 350 ms, growing slightly. Its other screens use only the fade below.
- Hanoi Tower: a dragged Ring follows the finger at once. A Ring slides to its place in 220 ms. Its other screens use only the fade below.
- Brick Breaker: a broken Brick grows and fades in 180 ms, and a cleared Board appears in 350 ms, growing slightly. The Ball never changes speed during a level.
- Space Fighter: a zapped Alien bursts in 380 ms, and a cleared Wave appears in 350 ms, growing slightly.
- Screens and cards: a short fade in, at most 200 ms. It must never delay a tap.
- Buttons: see Button Feedback above.
- When the device asks for reduced motion, all of these become instant, the glow stays still, and buttons do not change size. The Ball in Brick Breaker still moves, because it is the game. So do the Aliens and Zaps in Space Fighter, but its background stands still, and its Ship does not tilt, wobble or blink.

## Accessibility
- Every block has a label such as "Red, row 1, column 2" and reports whether it is picked.
- Hint and win messages are announced to screen readers.
- Garden Maze: ways out are buttons such as "Step right" and "Step left, already visited". The dark part of the Maze and the hidden Cheese are never described.
- Garden Maze by keyboard: on the web, the arrow keys move the Mouse, wherever the focus is. Holding one down walks at the Mouse's normal pace. The step buttons also work with Tab and Enter: after a Step, focus goes to the way straight on, then a new way, then the way back. After the Cheese is found it goes to the Maze, just before the Next button.
- Word Mix: Letters are buttons such as "Letter F" and "Take back F", and the count reads "Word 1 of 5". The answer is never read out before the Word is solved; after that the row reads "Your word: fox".
- Word Mix by keyboard: after a Letter is placed, focus goes to the next Letter in the Mix, or to the one just placed when the Mix is empty. A Letter taken back keeps the focus. When the Word is solved, focus goes to the row, just before the Next button; a new Word starts at its first Letter.
- Make the Number: buttons such as "Number 3", "plus" and "Take back times", and the count reads "Number 1 of 5". After a Puzzle is solved the Answer reads "Your answer: 5 times 9 plus 6".
- Make the Number by keyboard: after a Number is placed, focus goes to the next Number. A Number or Sign taken back is focused where it can be picked again. When the Puzzle is solved, focus goes to the Answer, just before the Next button; a new Puzzle starts at its first Number.
- Finish the Picture: the Sheet reads "Half of a heart", then "Your finished heart". The count reads "Picture 1 of 3", and the result is announced with its Stars.
- Finish the Picture by keyboard: all buttons work, but **drawing needs a finger, pen or mouse**. This is an exception to the rules here. After Done, focus goes to the Sheet, just before the Next button; a new Picture also starts there.
- Connect the Dots: the Next Dot is a button such as "Dot 5 of 20", and joining it says which one is next. The count reads "Picture 1 of 3". The Sheet never gives away the Hidden Picture; once found it reads "a duck".
- Connect the Dots by keyboard: the button on the Next Dot has the focus, and Enter or Space joins it. When the picture is found, focus goes to the Sheet, just before the Next button; a new Hidden Picture starts at its first Dot.
- Hanoi Tower: each Peg is a button such as "Peg 3, with the star, 2 rings, size 1 on top", which also says when its Top Ring is picked up and what a Hint shows. Messages and the result are announced.
- Hanoi Tower by keyboard: Enter or Space on a Peg picks up its Top Ring, and on another Peg puts it there. When the Tower is moved, focus goes to the Stand, just before the Next button; after "Play again" it goes to the first Peg.
- Brick Breaker: the Board says how to play it by keyboard. The messages and the result are announced, and the count reads "Board 1 of 3, 25 bricks to go". **Following the Ball needs sight.** This is an exception to the rules here, like drawing in Finish the Picture.
- Brick Breaker by keyboard: Left and Right slide the Paddle for as long as they are held, and Space or Up launches the Ball, wherever the focus is. Space on a button presses that button. When a Board is cleared, focus goes to the result, just before the Next button; a new Board has the focus itself.
- Space Fighter: the Sky says how to play it by keyboard. The messages and the result are announced, and the count reads "Wave 1 of 3, 16 aliens to go, life 5 of 5". **Playing needs sight**, as in Brick Breaker.
- Space Fighter by keyboard: Left and Right slide the Ship for as long as they are held, and Space or Up starts the Wave. Focus moves as in Brick Breaker.
- Icon-only buttons have labels: "Back to all games", "Stop playing".
- On the web, everything works by keyboard with a visible 4 px focus ring, except drawing in Finish the Picture.

## Empty, Error and Loading States
The app loads nothing from a network, so these are rare:
- **Loading:** the splash screen stays until fonts and saved progress are ready. No skeletons.
- **Storage failure:** play continues with no saved progress and no error message.
- **Unknown game or level in a web address:** go to the Games Directory.
- **Unexpected crash:** a friendly full-screen message with one button back to the Games Directory.

## References
- `mockups/app-shell.html` — app shell with placeholder games, phone and web
- `mockups/block-swap.html` — Block Swap, phone and web, all board sizes. Wins where the two differ. The app keeps its own faces and shades for green, pink, orange, white, navy and brown.
- `mockups/garden-maze.html` — Garden Maze, phone and web, all levels
- `mockups/word-mix.html` — Word Mix, phone and web, all levels
- `mockups/make-the-number.html` — Make the Number, phone and web, all levels
- `mockups/finish-the-picture.html` — Finish the Picture, phone and web, all levels
- `mockups/connect-the-dots.html` — Connect the Dots, phone and web, all levels
- `mockups/hanoi-tower.html` — Hanoi Tower, phone and web, all levels
- `mockups/brick-breaker.html` — Brick Breaker, phone and web, all Boards
- `mockups/space-fighter.html` — Space Fighter, phone and web, three Waves per level

All are bundled exports: open them in a browser to view.

## Open Questions
- [x] Review the six new block faces once drawn. Approved 2026-12-22.
- [ ] Which contact email goes on the About screen?
