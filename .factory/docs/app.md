# App Design — Simple Games

## Vision
Simple Games is a small collection of simple games for kids aged 4–10, on the web, Android and iPhone. It exists because a child should be able to open an app and just play: no subscription, no ads, no unsafe clicks, no sign-up and no data tracking. Once installed, it works without internet. The first game is **Block Swap**, a color-sorting puzzle. The second is **Garden Maze**, where a mouse looks for cheese in the dark. The third is **Word Mix**, where a child puts the letters of a word back in order. The fourth is **Make the Number**, where a child adds, subtracts and multiplies to reach a big number. The fifth is **Finish the Picture**, where a child draws the missing half of a picture. The sixth is **Connect the Dots**, where a child joins numbered dots to find a hidden picture. The seventh is **Hanoi Tower**, where a child moves a tower ring by ring to another peg. The eighth is **Brick Breaker**, where a child bounces a ball to break rows of bricks. The ninth is **Space Fighter**, where a child flies a rocket ship and zaps silly aliens. The app is built so more games can be added later.

## Target User
**Primary: kids aged 4–10**, playing on their own on a phone, tablet or desktop. The youngest cannot read yet, so pictures, color and icons must carry the meaning, and text only supports them. There are three exceptions. Word Mix suits children who are starting to read, Make the Number suits children who can add, and Connect the Dots suits children who know their numbers: up to 10 at Easy, 20 at Medium and 40 at Hard. Their Hints keep others from getting stuck, and at Easy the next dot always glows. Hanoi Tower needs no reading, but takes planning, so it has Hints too. Brick Breaker and Space Fighter need quick hands but no reading. Nobody can lose Brick Breaker; in Space Fighter a child may have to try a wave again. They want to start playing at once and feel they succeeded.

**Secondary: the grown-ups who install it.** They want something they can hand to a child without supervising every tap. The About screen is written for them.

Today these families use free games that come with ads, subscriptions, purchases and tracking.

## Problem Statement
**Before:** Kids' games interrupt play with ads and subscription prompts, include links that lead out of the app, and collect data. A child can easily tap something unsafe, so a grown-up has to stay close.

**After:** The child opens the app, picks a game and plays. Nothing can be bought, nothing leads out of the app, and nothing about the child is collected.

## Core User Journey
1. The child opens the app and sees "Pick a game" with a large picture card per game.
2. They tap a game and see its picture, a short how-to with a visual example, and its levels.
3. They pick a level (for Block Swap, a board size from 3×3 to 10×10; for Garden Maze, Word Mix, Finish the Picture, Connect the Dots, Hanoi Tower, Brick Breaker and Space Fighter, Easy, Medium or Hard; Make the Number adds Expert and Master).
4. They tap Start and the game fills the screen.
5. They play. They can start over, or tap X to go back to the game details, at any time.
6. They finish and see a result, such as "You did it! Solved in 4 moves".
7. They go to the next level, play the same one again, or, after the last level, return to all games.

## Domain Model
- The **Games Directory** lists many **Games**.
- A **Game** has a name, picture, short description, how-to-play content and an ordered list of **Levels**.
- A **Level** belongs to one Game. **Each Game defines its own kind of levels**: Block Swap uses board sizes, Garden Maze, Word Mix, Finish the Picture, Connect the Dots, Hanoi Tower, Brick Breaker and Space Fighter use Easy / Medium / Hard, Make the Number adds Expert and Master. Shared code must not assume a fixed set.
- A **Play Session** is one Game played at one Level. It ends in a **Result**, or is stopped early with no Result.
- A **Result** belongs to one Play Session. Its measure depends on the Game (Block Swap and Hanoi Tower count moves; fewer is better. Finish the Picture counts Stars; more is better. Garden Maze, Word Mix, Make the Number, Connect the Dots, Brick Breaker and Space Fighter only record that the level is finished).
- **Saved Progress** is kept on the device per Game: the last Level picked and the best Result for each Level.

### Block Swap
- A **Board** is an N×N grid of **Blocks**, with N from 3 to 10.
- A board of size N uses N **Block Colors**, with N Blocks of each. Each color has its own face, so colors can be told apart without color vision.
- Color order: Red, Yellow, Blue, Green, Purple, Pink, Orange, White, Navy, Brown. Size N uses the first N.
- A **Swap** exchanges two Blocks that touch horizontally or vertically. Each Swap counts as one **Move**.
- The child can drag a Block onto a touching one to swap them. A dragged Block moves along its row or column, at most one place. Let go more than halfway and it is a Swap; earlier, the Block goes back and it is not a Move.
- Tapping works too. Tap a Block to pick it up; tap it again to put it down. Tapping a touching Block swaps them. Tapping a Block that does not touch picks up that one instead.
- Each new Board is **shuffled** at random. It must never start solved. Any arrangement can be solved, because swapping touching Blocks can reach every other arrangement.
- **Start over** returns the current Board to its starting arrangement. **Play again** and opening a level both create a new shuffle.
- The Board is **solved** when every row is a single color, or every column is a single color.

### Garden Maze
- A **Maze** is a grid of **Squares**. To fill the screen, it has more rows on a window at least as high as wide, and more columns on a wider one. The window counts when the Maze is made; after that, the Maze keeps its shape.

| Level | Tall window | Wide window |
|---|---|---|
| Easy | 5×6 | 6×5 |
| Medium | 7×8 | 9×7 |
| Hard | 9×11 | 13×10 |

- A **Passage** joins two touching Squares. A **Wall** stands between touching Squares with no Passage.
- There is exactly one route between any two Squares, with no loops, so the cheese can always be reached.
- The **Mouse** starts in a random Square. The **Cheese** is hidden in another random Square, at least half of the longest possible walk away, so it is never right next door.
- The Cheese is not shown, and nothing hints at it, until the Mouse reaches it.
- A **Step** moves the Mouse through one Passage. It may go back the way it came. Walls block it; there is no penalty.
- It is night: the child sees only the Squares visited so far, the Walls around them, and the ways out of them. Everything else stays dark.
- The Maze is **finished** when the Mouse reaches the Cheese. The whole Maze then lights up.
- Opening a level and **Play again** make a new random Maze, with a new start and a new place for the Cheese. **Start over** returns the Mouse to the start of the same Maze, with the Cheese in the same place, and makes it dark again.

### Word Mix
- A **Word** is made of **Letters**. Levels: Easy 3 letters, Medium 5, Hard 7.
- Each level has a **Word List** of 100 Words, stored in the app. They are in American spelling and are words a child knows: no names, brands, or rude, scary or violent words. No Word's Letters also spell another common word, so a correct answer is never called wrong.
- A Play Session is 5 different Words, picked at random from the level's Word List.
- The Letters of a Word are shown in a random order, the **Mix**. It never starts as the finished Word.
- The Word has one **Place** per Letter. The child can drag a Letter into any Place, from one Place to another, or out again. Near a Place is good enough.
- Dropping a Letter from the Mix on a full Place sends the Letter there back to the Mix. Dragging between two full Places makes the Letters change places.
- Tapping works too: a Letter in the Mix goes to the first empty Place, and a Letter in a Place goes back.
- The Word is **solved** when every Place has the right Letter. Two of the same Letter, as in PANDA, can be used in either order.
- When all Places are full but the Word is wrong, the child is told so and can take Letters back. There is no penalty.
- A **Hint** keeps the Letters that are right from the start of the Word, sends the others back, and puts in the next right Letter. Hints are unlimited and free.
- The level is **finished** when all 5 Words are solved.
- Opening a level and **Play again** both pick new Words.

### Make the Number
- A **Puzzle** has a **Target**, the big number to make, and a few **Numbers** to make it from. All the Numbers in a Puzzle are different.
- The **Answer** is a row of **Places**: a Number, a **Sign**, a Number and so on. The Signs are +, − and ×.
- There are five levels:

| Level | Signs | Numbers shown | Numbers used | Numbers from | Target from |
|---|---|---|---|---|---|
| Easy | + | 4 | 3 | 1 to 6 | 6 to 15 |
| Medium | + − | 4 | 3 | 1 to 12 | 1 to 20 |
| Hard | + − | 5 | 4 | 2 to 12 | 1 to 20 |
| Expert | + − × | 5 | 4 | 2 to 9 | 31 to 60 |
| Master | + − × | 6 | 5 | 2 to 9 | 36 to 60 |

- One Number is always left over. Each Number can be used once. A Sign can be used many times.
- The child can drag a Number into any Place for a Number, and a Sign into any Place for a Sign. Near a Place is good enough. They can also be dragged from one Place to another, or out of the Answer again.
- A Number dropped on a full Place sends the Number there back, and a Sign replaces the Sign there. Dragging between two full Places makes the two change places.
- Tapping works too: a Number goes to the first empty Place for a Number, and a Sign to the first empty Place for a Sign. Tapping either one in the Answer takes it back.
- At Easy the Signs are already there and stay there.
- × goes first, as in school: 2 + 3 × 4 makes 14.
- The Puzzle is **solved** when every Place is full and the Answer makes the Target. Any Answer that makes it is right, not only the one the app had in mind.
- When every Place is full but the Answer makes something else, the child is told what it makes and can change it. There is no penalty.
- A **Hint** finds the right Answer closest to the child's, and puts right the first Place that differs. Hints are unlimited and free.
- A Play Session is 5 Puzzles with different Targets, made at random. Every Puzzle can be solved, and its Target is never one of its Numbers. From Medium on, the Answer the app has in mind uses − and never passes through a number below 0, and at Expert and Master the Target cannot be reached without ×.
- The level is **finished** when all 5 Puzzles are solved.
- Opening a level and **Play again** both make new Puzzles.

### Finish the Picture
- A **Picture** is the same on both sides of a **Middle Line**. Its left half is already drawn and colored. The child draws the right half, the **Missing Half**.
- The Picture is on a square **Sheet**, 400 by 400, with the Middle Line at 200.
- There are three levels with twelve Pictures each. A Play Session is 3 different Pictures, picked at random from the level's twelve. The levels differ in the **Guide**, the help shown on the Missing Half:

| Level | Guide | Pictures |
|---|---|---|
| Easy | A dotted line to follow | Heart, house, tree, star, mushroom, balloon, kite, apple, ghost, umbrella, bell, pear |
| Medium | A few dots to join | Butterfly, rocket, cat, bunny, snowman, crown, bear, frog, pig, turtle, dog, pumpkin |
| Hard | None | Owl, robot, castle, penguin, ladybug, car, monster, cake, bee, truck, lion, gift |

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
- Opening a level and **Play again** both pick new Pictures.
- Drawings are never saved. They are gone when the child moves on.

### Connect the Dots
- A **Hidden Picture** is an outline made of numbered **Dots**. The child joins the Dots in order, starting at 1, to find out what it is.
- The Dots are on a square **Sheet**, 400 by 400. Each Dot has its **Number** next to it.
- There are three levels with twelve Hidden Pictures each:

| Level | Dots | Hidden Pictures |
|---|---|---|
| Easy | 10 | Star, fish, ice cream, house, heart, boat, kite, crown, tree, rocket, carrot, gem |
| Medium | 20 | Duck, whale, mushroom, cat, apple, car, bird, umbrella, bell, butterfly, cupcake, snail |
| Hard | 40 | Dinosaur, elephant, octopus, giraffe, castle, train, crab, crocodile, owl, bunny, horse, turtle |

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

### Hanoi Tower
- A **Tower** is a stack of **Rings** of different sizes, the biggest at the bottom. There are three **Pegs**. The Tower starts on the first Peg, and the last one is the **Star Peg**.
- There are three levels:

| Level | Rings | Fewest Moves |
|---|---|---|
| Easy | 3 | 7 |
| Medium | 4 | 15 |
| Hard | 5 | 31 |

- Only the **Top Ring** of a Peg can be picked up. It can go on an empty Peg or on a bigger Ring, never on a smaller one.
- Each Ring put on another Peg counts as one **Move**. Putting it back where it was does not.
- The child can drag a Ring to a Peg, or tap a Ring to pick it up and then tap a Peg. Tapping its own Peg puts it down again.
- A Ring dropped on a smaller one goes back to where it was, and the child is told why. There is no penalty, and it is not a Move.
- A **Hint** shows the best next Move from any position: it marks the Ring and the Peg to put it on, until a Ring is moved. Hints are unlimited and free.
- The Tower is **moved** when all Rings are on the Star Peg. The level is then finished. Its Result is the number of Moves; fewer is better.
- The **Fewest Moves** are the fewest a level can be finished in. The result says whether the child did it in that many.
- **Start over** and **Play again** both put the Tower back on the first Peg. Nothing is random.

### Brick Breaker
- A **Board** has rows of **Bricks** at the top, a **Paddle** at the bottom and one **Ball**.
- The Bricks of a Board make a **Shape**, such as a heart or a robot. Each of the three levels has eight Shapes of its own:

| Level | Ball | Paddle | Shapes |
|---|---|---|---|
| Easy | Slow | Wide | Heart, house, tree, fish, boat, mushroom, smile, flower |
| Medium | Quick | Medium | Butterfly, rocket, cat, crown, car, umbrella, duck, ghost |
| Hard | Fast | Narrow | Robot, castle, owl, dinosaur, rainbow, spaceship, crab, whale |

- A Play Session is 3 Boards with different Shapes, picked at random from the level's eight.
- To fill the screen, each Shape is drawn once for tall windows and once for wide ones. The window counts when the Board is opened; after that, the Board keeps its Bricks.
- The child slides the Paddle left and right. The Ball waits on the Paddle until it is **launched**.
  - With a finger, the child drags the Paddle: it moves as far as the finger, from where it is. The finger can be anywhere on the Board. Letting go after a drag launches a waiting Ball. A tap does nothing.
  - The Paddle follows the mouse, and a click launches the Ball. On a keyboard, the arrow keys and Space do the same.
- The Ball bounces off the sides, the top, the Paddle and the Bricks. Its speed never changes during a level.
- Where the Ball lands on the Paddle decides where it goes: the further from the middle, the wider the bounce. It never goes straight up.
- A colored Brick **breaks** when the Ball touches it. Color makes no difference. **Gray Bricks** never break. Every Hard Board has some, and the other levels have none. They never stand right below a whole group of colored Bricks, because the Ball could hardly reach those.
- A Ball that falls past the Paddle is a **Drop**. It comes back to the Paddle, and the broken Bricks stay broken. There are no lives, and a child cannot lose.
- With fewer than 7 colored Bricks left, the Paddle often aims the Ball at one of them, so the end does not take long. A Ball caught between Gray Bricks turns a little until it gets out.
- The Board is **cleared** when all colored Bricks are broken. The child is told how many Drops there were.
- The level is **finished** when all 3 Boards are cleared. There is nothing to measure.
- **Start over** and **Do it again** put back all Bricks of the same Shape. Opening a level and **Play again** both pick new Shapes.

### Space Fighter
- The **Sky** has a **Wave** of **Aliens** at the top and the child's **Ship** near the bottom.
- There are three levels. Each has nine Waves of its own: six plain ones, and three with a **Big Alien**.
- A Play Session is 3 different Waves, picked at random from the level's own: two plain ones, and then one with a Big Alien.

| Level | Goo | Dives | Aliens in a row, tall / wide window |
|---|---|---|---|
| Easy | Only from the Big Alien | None | 4 / 8 |
| Medium | Some | Some | 6 / 12 |
| Hard | Lots | Many | 8 / 16 |

- To fill the screen, a Wave has other Aliens on a tall window than on a wide one. The window counts when the Wave is opened; after that, the Wave keeps its Aliens.
- The child slides the Ship left and right. It waits until the child **starts** the Wave, and then **zaps** by itself, straight up, for as long as the Wave lasts.
  - With a finger, the child drags the Ship: it moves as far as the finger, from where it is. Letting go after a drag starts a waiting Wave. A tap does nothing.
  - The Ship follows the mouse, and a click starts the Wave. On a keyboard, the arrow keys and Space do the same.
- An Alien hit by a **Zap** is gone. Its color makes no difference. An Alien with a **Helmet** takes two hits: the first one breaks the Helmet. Helmets are only on Hard.
- A Big Alien takes 14, 28 or 40 hits. A bar above it shows how many are left.
- The Aliens sway from side to side. In a **Dive**, one Alien swoops toward where the Ship was, leaves at the bottom and comes back to its place from the top.
- **Goo** falls straight down from an Alien, or from the Big Alien.
- Goo or a diving Alien that touches the Ship is a **Bump**. The Ship is dizzy and does not zap for 0.9 seconds, and nothing can bump it again for 3 seconds.
- The Ship has a **Life Bar** with 5 parts, at every level. It is full at the start of each Wave, and each Bump takes one part.
- When the Life Bar is empty, the Ship is **worn out** and the Wave ends without a Result. **Try again** brings back all Aliens of the same Wave, with a full Life Bar. Waves cleared before stay cleared.
- Now and then a zapped Alien drops a **Star**. A Ship that catches it has **Star Power** for 6 seconds: it zaps in three directions. The Star also fills one part of the Life Bar.
- The Wave is **cleared** when all Aliens are gone. The child is told how many Bumps there were.
- The level is **finished** when all 3 Waves are cleared. There is nothing to measure.
- **Start over** and **Do it again** bring back all Aliens of the same Wave. Opening a level and **Play again** both pick new Waves.

## Core Features (v1)
1. A child can browse all games in the Games Directory.
2. A child can view a game's details: picture, how to play and levels.
3. A child can choose a level from the set that game defines.
4. A child can play Block Swap at any board size from 3×3 to 10×10.
5. A child can play Garden Maze at Easy, Medium and Hard, with a new maze each time.
6. A child can play Word Mix at Easy, Medium and Hard, with 5 random words each time and free hints.
7. A child can play Make the Number at five levels, with 5 random puzzles each time and free hints.
8. A child can play Finish the Picture at Easy, Medium and Hard, drawing the missing half of 3 random pictures each time for stars.
9. A child can play Connect the Dots at Easy, Medium and Hard, joining numbered dots to find 3 random pictures each time, with free hints.
10. A child can play Hanoi Tower at Easy, Medium and Hard, moving a tower of 3, 4 or 5 rings to another peg, with free hints.
11. A child can play Brick Breaker at Easy, Medium and Hard, breaking 3 random pictures made of bricks with a bouncing ball, without lives or losing.
12. A child can play Space Fighter at Easy, Medium and Hard, zapping 3 random waves of aliens each time, with a life bar and as many tries as they like.
13. A child can stop playing at any time, and can start a Block Swap, Garden Maze or Hanoi Tower level, a Brick Breaker board or a Space Fighter wave, over.
14. A child sees a result after finishing and can go to the next level or play again.
15. The app remembers the last level picked and the best result per level, on the device only.
16. A child can see which levels they have finished, with the best result if the game has one.
17. A grown-up can read the About screen.
18. The app works without internet once installed.

## Out of Scope (v1)
- Any game other than Block Swap, Garden Maze, Word Mix, Make the Number, Finish the Picture, Connect the Dots, Hanoi Tower, Brick Breaker and Space Fighter
- Free drawing, and saving or sharing drawings
- Accounts, sign-up or profiles
- Ads, purchases or subscriptions
- Analytics, tracking or any data leaving the device
- Links that take a child out of the app
- Online multiplayer, leaderboards or chat
- Admin panel or remote content management
- Languages other than English, and a language switch (planned for later)
- Sound and music
- Win celebration effects such as confetti (possible later)

## Success Criteria
- A child who cannot read can start a game within three taps, without help.
- Block Swap is fully playable in airplane mode once the app is installed.
- Every screen works on phone, tablet and desktop.
- No tap in the app leads to an ad, a purchase or an outside page.
- The app sends no data about the child or their play to any server.
- Last level and best results are still there after the app is closed and reopened.

## Constraints

| Constraint | Decision |
|-----------|---------|
| Single user or multi-user? | Single user — one player per device |
| Auth required? | No |
| Online only or offline capable? | Offline capable |
| Desktop, mobile, or both? | Both — phone, tablet and desktop |
| Real-time, event-driven, or CRUD-only? | Turn-based, except Brick Breaker and Space Fighter, where things move in real time; all game logic runs on the device |
| Persistent data or ephemeral? | Persistent, stored on the device only |

## Design Sources
- `mockups/app-shell.html` — app shell: directory, details, game and About screens
- `mockups/block-swap.html` — Block Swap at all board sizes, including the solved state. Where the two differ, this one wins. The app differs: Blocks can be dragged as well as tapped, and six Blocks keep the faces and colors drawn for the app.
- `mockups/garden-maze.html` — Garden Maze: directory, details and all levels, including the cheese found. The app differs: the cheese is hidden until it is reached, and it and the start are in random places. Phones keep two columns in the directory, although it shows one.
- `mockups/word-mix.html` — Word Mix: directory, details and all levels, including the solved state. The app differs: it has 100 Words per level, not 5, and the Words and their Mixes are random. Phones keep two columns in the directory, although it shows one.
- `mockups/make-the-number.html` — Make the Number: directory, details and all levels, including the wrong and solved states. The app differs: its Puzzles are random, not 5 fixed ones per level, and its levels have names, not numbers.
- `mockups/finish-the-picture.html` — Finish the Picture: directory, details and all levels, including a half-drawn and a finished picture. The app differs: it has twelve Pictures per level, not three, and picks 3 at random. It saves the best total of Stars, and has "Play again" after the third Picture.
- `mockups/connect-the-dots.html` — Connect the Dots: directory, details and all levels, including half-joined dots and a found picture. The app differs: it has twelve Hidden Pictures per level, not three, and picks 3 at random. It shows a star on finished levels, and has "Play again" after the third Hidden Picture.
- `mockups/hanoi-tower.html` — Hanoi Tower: directory, details and all levels, including a dragged ring and the moved tower. The app differs: tapping works as well as dragging, it counts the Moves during play and saves the fewest, and it has "All games" and "Play again" at the end like the other games.
- `mockups/brick-breaker.html` — Brick Breaker: directory, details and all nine Boards, including the Ball in the air and a cleared Board. The app differs: its Boards are 24 Shapes, picked at random, not three fixed Boards per level. A finger drags the Paddle, which does not jump to it, and a tap does not launch the Ball. It saves finished levels, has "Play again" after the third Board and "All games" after Hard, and limits how far a Board stretches.
- `mockups/space-fighter.html` — Space Fighter: directory, details and all nine of its Waves, including a Dive with Goo and a cleared Wave. The app differs: the Ship has a Life Bar, and a Wave can end without being cleared. It has nine Waves per level, not three, and picks 3 at random. A finger drags the Ship, which does not jump to it, and a tap does not start the Wave. It saves finished levels, has "Play again" after the third Wave and "All games" after Hard, and limits how far the Sky stretches.

## Open Questions
- [x] Languages: English only in v1. More will be added later.
- [x] Starting boards: a new shuffle each time. Best results are therefore a rough guide, since some shuffles need fewer moves than others.
- [x] Best result: shown on the level buttons in Game Details.
- [ ] "Start over" keeps the same board and "Play again" makes a new one. This is a default; confirm.
- [ ] Which contact email goes on the About screen? The mockup has a placeholder. It should be plain text, not a link, to keep the "no unsafe clicks" promise.
- [ ] On a phone, 10×10 blocks are about 36 px wide, which is small for the youngest kids. Default: keep all sizes, since the child starts at 3×3.
