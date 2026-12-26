# Frontend — Simple Games

## Folder Structure

This tree is the layout contract. Task files use these exact paths.

```
src/
├── app/                                  ← Expo Router routes only, no logic or styling
│   ├── _layout.tsx                       ← fonts, splash screen, SavedProgressProvider, crash screen
│   ├── index.tsx                         ← Games Directory
│   ├── about.tsx
│   ├── +not-found.tsx                    ← redirects to the Games Directory
│   └── games/
│       └── [gameId]/
│           ├── index.tsx                 ← Game Details
│           └── play/
│               └── [levelId].tsx         ← Game
├── screens/                              ← app shell UI, knows no game rules
│   ├── games-directory/
│   │   ├── GamesDirectoryScreen.tsx
│   │   ├── GameFeatureCard.tsx           ← used while there is one game
│   │   └── GameCard.tsx                  ← grid card, used from two games up
│   ├── game-details/
│   │   ├── GameDetailsScreen.tsx
│   │   ├── LevelPicker.tsx
│   │   └── LevelButton.tsx               ← level name, detail, star and best result
│   ├── about/
│   │   ├── AboutScreen.tsx
│   │   └── AboutPicture.tsx
│   └── crash/
│       └── CrashScreen.tsx
├── games/
│   ├── game.types.ts                     ← Game, Level and Result contract
│   ├── gamesDirectory.ts                 ← ordered list of games, findGame, findLevel
│   ├── block-swap/
│   │   ├── blockSwapGame.ts              ← implements the Game contract
│   │   ├── blockSwapText.ts
│   │   ├── blockSwapLevels.ts            ← 3×3 to 10×10
│   │   ├── logic/                        ← pure functions, no React
│   │   │   ├── board.types.ts
│   │   │   ├── shuffleBoard.ts
│   │   │   ├── swapBlocks.ts
│   │   │   ├── areTouching.ts
│   │   │   ├── findDragTarget.ts         ← how far a Block can be dragged, and what it swaps with
│   │   │   └── isBoardSolved.ts
│   │   ├── state/
│   │   │   ├── blockSwapReducer.ts
│   │   │   └── useBlockSwapSession.ts
│   │   └── components/
│   │       ├── BlockSwapPlay.tsx         ← the whole Game screen
│   │       ├── Board.tsx
│   │       ├── Block.tsx                 ← what a block looks like, and how it moves
│   │       ├── BlockButton.tsx           ← invisible button over one place on the board, for taps
│   │       ├── BlockFace.tsx             ← picks the face for a Block Color
│   │       ├── faces/                    ← one SVG component per Block Color
│   │       ├── useBlockSwapLayout.ts     ← Board and Block sizes for the window
│   │       ├── BlockSwapPicture.tsx      ← picture for the card and details
│   │       └── BlockSwapHowToPlay.tsx    ← rows and columns example
│   ├── garden-maze/
│   │   ├── gardenMazeGame.ts             ← implements the Game contract
│   │   ├── gardenMazeText.ts
│   │   ├── gardenMazeLevels.ts           ← Easy, Medium and Hard, with their Maze sizes for tall and wide windows
│   │   ├── gardenMazeColors.ts           ← Maze colors and level button colors
│   │   ├── logic/                        ← pure functions, no React
│   │   │   ├── maze.types.ts
│   │   │   ├── findPlace.ts              ← row and column of a Square
│   │   │   ├── growMaze.ts               ← a random Maze with no loops, and a random start
│   │   │   ├── hideCheese.ts             ← a random Square, far enough from the start
│   │   │   ├── findNeighbors.ts          ← touching Squares, with or without a Wall
│   │   │   ├── findWaysOut.ts            ← touching Squares a Passage leads to
│   │   │   ├── findTapDirection.ts       ← which way a tap on the Maze points
│   │   │   ├── findVisibleMaze.ts        ← what the child can see in the dark
│   │   │   ├── takeStep.ts
│   │   │   └── isCheeseFound.ts
│   │   ├── state/
│   │   │   ├── gardenMazeReducer.ts
│   │   │   └── useGardenMazeSession.ts
│   │   └── components/
│   │       ├── GardenMazePlay.tsx        ← the whole Game screen
│   │       ├── Maze.tsx                  ← frame, taps and keyboard focus
│   │       ├── Path.tsx                  ← shapes only, for use inside an Svg
│   │       ├── Walls.tsx                 ← shapes only, for use inside an Svg
│   │       ├── StepButton.tsx            ← covers a Square next to the Mouse, with its arrow
│   │       ├── WalkingMouse.tsx          ← moves the Mouse along its trail
│   │       ├── useArrowKeys.ts           ← steps with the arrow keys, web only
│   │       ├── useGardenMazeLayout.ts    ← size of the Squares and the frame for the window
│   │       ├── Mouse.tsx                 ← shapes only, for use inside an Svg
│   │       ├── Cheese.tsx                ← shapes only, for use inside an Svg
│   │       ├── GardenMazePicture.tsx     ← picture for the card and details
│   │       └── GardenMazeHowToPlay.tsx
│   ├── word-mix/
│   │   ├── wordMixGame.ts                ← implements the Game contract
│   │   ├── wordMixText.ts
│   │   ├── wordMixLevels.ts              ← Easy, Medium and Hard, with their Word Lists
│   │   ├── wordMixColors.ts              ← tile colors and level button colors
│   │   ├── words/                        ← 100 Words per level
│   │   │   ├── easyWords.ts
│   │   │   ├── mediumWords.ts
│   │   │   └── hardWords.ts
│   │   ├── logic/                        ← pure functions, no React
│   │   │   ├── word.types.ts
│   │   │   ├── pickWords.ts              ← 5 different random Words
│   │   │   ├── mixLetters.ts             ← a random Mix, with every Place empty
│   │   │   ├── placeLetter.ts
│   │   │   ├── takeBackLetter.ts
│   │   │   ├── dropLetter.ts             ← puts a dragged Letter in a chosen Place, or back
│   │   │   ├── giveHint.ts
│   │   │   └── isWordSolved.ts
│   │   ├── state/
│   │   │   ├── wordMixReducer.ts
│   │   │   └── useWordMixSession.ts
│   │   └── components/
│   │       ├── WordMixPlay.tsx           ← the whole play area
│   │       ├── WordPlaces.tsx            ← the row of Places, and its shake
│   │       ├── LetterMix.tsx             ← the mixed-up Letters, with gaps for used ones
│   │       ├── LetterTile.tsx            ← one Letter, as a button until the Word is solved
│   │       ├── LetterFace.tsx            ← what a Letter tile looks like, also while it is dragged
│   │       ├── useLetterFocus.ts         ← keeps keyboard focus when a Letter moves, web only
│   │       ├── useWordMixLayout.ts       ← sizes of the Places, the Mix and the texts for the window
│   │       ├── WordMixPicture.tsx        ← picture for the card and details
│   │       └── WordMixHowToPlay.tsx
│   ├── make-the-number/
│   │   ├── makeTheNumberGame.ts          ← implements the Game contract
│   │   ├── makeTheNumberText.ts
│   │   ├── makeTheNumberLevels.ts        ← Easy to Master, with their Puzzle rules
│   │   ├── makeTheNumberColors.ts        ← tile colors and level button colors
│   │   ├── logic/                        ← pure functions, no React
│   │   │   ├── puzzle.types.ts
│   │   │   ├── makePuzzle.ts             ← one random Puzzle that can be solved
│   │   │   ├── pickPuzzles.ts            ← 5 Puzzles with different Targets
│   │   │   ├── workOut.ts                ← what an Answer makes, with × first
│   │   │   ├── workLeftToRight.ts        ← what it makes without that rule
│   │   │   ├── placeNumber.ts
│   │   │   ├── placeSign.ts
│   │   │   ├── takeBack.ts               ← takes back a Number or a Sign
│   │   │   ├── dropNumber.ts             ← puts a dragged Number in a chosen Place, or back
│   │   │   ├── dropSign.ts               ← the same for a Sign
│   │   │   ├── moveBetweenPlaces.ts      ← what both of them do with the Places
│   │   │   ├── giveHint.ts
│   │   │   ├── isAnswerFull.ts
│   │   │   └── isPuzzleSolved.ts
│   │   ├── state/
│   │   │   ├── makeTheNumberReducer.ts
│   │   │   └── useMakeTheNumberSession.ts
│   │   └── components/
│   │       ├── MakeTheNumberPlay.tsx     ← the whole play area
│   │       ├── Target.tsx                ← the big number to make
│   │       ├── AnswerRow.tsx             ← the Answer in one or two lines, and its shake
│   │       ├── NumberTiles.tsx           ← the Numbers to pick from, with gaps for used ones
│   │       ├── NumberTile.tsx            ← one Number, as a button until the Puzzle is solved
│   │       ├── NumberFace.tsx            ← what a Number looks like, also while it is dragged
│   │       ├── SignButtons.tsx           ← the Signs to pick from
│   │       ├── SignButton.tsx            ← one Sign
│   │       ├── SignFace.tsx              ← what a Sign looks like, also while it is dragged
│   │       ├── useAnswerFocus.ts         ← keeps keyboard focus when a Number or Sign moves, web only
│   │       ├── useMakeTheNumberLayout.ts ← sizes and spacing for the window
│   │       ├── MakeTheNumberPicture.tsx  ← picture for the card and details
│   │       └── MakeTheNumberHowToPlay.tsx
│   ├── finish-the-picture/
│   │   ├── finishThePictureGame.ts       ← implements the Game contract
│   │   ├── finishThePictureText.ts
│   │   ├── finishThePictureLevels.ts     ← Easy, Medium and Hard, with their Guide and Pictures
│   │   ├── finishThePictureColors.ts     ← Sheet colors and level button colors
│   │   ├── pictures/                     ← the art: one file per Picture
│   │   │   ├── picture.types.ts
│   │   │   └── heartPicture.tsx          ← and 35 more, twelve per level
│   │   ├── logic/                        ← pure functions, no React
│   │   │   ├── drawing.types.ts
│   │   │   ├── sheet.ts                  ← where the Middle Line is
│   │   │   ├── pickPictures.ts           ← 3 different random Pictures
│   │   │   ├── startLine.ts              ← keeps Lines on the Missing Half
│   │   │   ├── extendLine.ts
│   │   │   ├── findOutlinePoints.ts      ← points along the Missing Half
│   │   │   └── countStars.ts
│   │   ├── state/
│   │   │   ├── finishThePictureReducer.ts
│   │   │   └── useFinishThePictureSession.ts
│   │   └── components/
│   │       ├── FinishThePicturePlay.tsx  ← the whole play area
│   │       ├── Sheet.tsx                 ← the paper, and drawing on it
│   │       ├── pencilCursor.ts           ← mouse cursor for drawing, web only
│   │       ├── HalfPicture.tsx           ← left half and Guide
│   │       ├── WholePicture.tsx          ← both halves, colored in
│   │       ├── FinishedDetails.tsx       ← the face and other Details, and how they appear
│   │       ├── DrawnLine.tsx             ← one of the child's Lines
│   │       ├── MiddleLine.tsx            ← shapes only, for use inside an Svg, like the next four
│   │       ├── ColoredShapes.tsx
│   │       ├── Outlines.tsx
│   │       ├── DottedOutlines.tsx
│   │       ├── GuideDots.tsx
│   │       ├── useFinishThePictureLayout.ts ← sizes of the paper and the Stars for the window
│   │       ├── DrawingButtons.tsx        ← Undo and Done
│   │       ├── StarRow.tsx
│   │       ├── FinishThePicturePicture.tsx ← picture for the card and details
│   │       └── FinishThePictureHowToPlay.tsx
│   ├── connect-the-dots/
│   │   ├── connectTheDotsGame.ts         ← implements the Game contract
│   │   ├── connectTheDotsText.ts
│   │   ├── connectTheDotsLevels.ts       ← Easy, Medium and Hard, with their Hidden Pictures
│   │   ├── connectTheDotsColors.ts       ← Sheet colors and level button colors
│   │   ├── hidden-pictures/              ← the Dots and art: one file per Hidden Picture
│   │   │   ├── hiddenPicture.types.ts
│   │   │   └── starPicture.tsx           ← and 35 more, twelve per level
│   │   ├── logic/                        ← pure functions, no React
│   │   │   ├── dot.types.ts
│   │   │   ├── pickHiddenPictures.ts     ← 3 different random Hidden Pictures
│   │   │   ├── findClosestDot.ts
│   │   │   ├── joinNextDot.ts
│   │   │   ├── tapDot.ts                 ← joins the Next Dot, or remembers a wrong one
│   │   │   ├── isOnDot.ts                ← tells a tap on a Dot from a resting palm
│   │   │   ├── drawThroughDots.ts        ← joins the Dots on the way of the finger
│   │   │   └── isPictureFound.ts
│   │   ├── state/
│   │   │   ├── connectTheDotsReducer.ts
│   │   │   └── useConnectTheDotsSession.ts
│   │   └── components/
│   │       ├── ConnectTheDotsPlay.tsx    ← the whole play area
│   │       ├── Sheet.tsx                 ← the paper, and tapping and drawing on it
│   │       ├── NumberedDots.tsx          ← shapes only, for use inside an Svg
│   │       ├── JoinedLine.tsx            ← shapes only, for use inside an Svg
│   │       ├── Glow.tsx                  ← behind the Next Dot
│   │       ├── NextDotButton.tsx         ← joins the Next Dot by keyboard or screen reader
│   │       ├── FoundPicture.tsx          ← colored in, and how it appears
│   │       ├── useConnectTheDotsLayout.ts ← size of the paper for the window
│   │       ├── HintButton.tsx
│   │       ├── ConnectTheDotsPicture.tsx ← picture for the card and details
│   │       ├── pictureDigits.ts          ← the Numbers in that picture, as shapes
│   │       └── ConnectTheDotsHowToPlay.tsx
│   ├── hanoi-tower/
│   │   ├── hanoiTowerGame.ts             ← implements the Game contract
│   │   ├── hanoiTowerText.ts
│   │   ├── hanoiTowerLevels.ts           ← Easy, Medium and Hard, with how many Rings they have
│   │   ├── hanoiTowerColors.ts           ← Ring and Stand colors and level button colors
│   │   ├── logic/                        ← pure functions, no React
│   │   │   ├── tower.types.ts
│   │   │   ├── buildTower.ts             ← every Ring on the first Peg
│   │   │   ├── findTopRing.ts
│   │   │   ├── canPutRing.ts             ← never on a smaller Ring
│   │   │   ├── moveRing.ts
│   │   │   ├── findBestMove.ts           ← the Hint
│   │   │   ├── countFewestMoves.ts
│   │   │   ├── isTowerMoved.ts
│   │   │   ├── findPegAt.ts              ← which Peg a place on the Stand belongs to
│   │   │   └── findRingPlace.ts          ← where a Ring is on the Stand, how high it can be lifted, and its size
│   │   ├── state/
│   │   │   ├── hanoiTowerReducer.ts
│   │   │   └── useHanoiTowerSession.ts
│   │   └── components/
│   │       ├── HanoiTowerPlay.tsx        ← the whole play area
│   │       ├── Stand.tsx                 ← Pegs and Rings, and dragging and tapping them
│   │       ├── PegButton.tsx             ← lights up, and works by keyboard or screen reader
│   │       ├── Ring.tsx                  ← one Ring, and how it slides
│   │       ├── RingFace.tsx              ← shapes only, for use inside an Svg
│   │       ├── PegStar.tsx               ← shapes only, for use inside an Svg
│   │       ├── useHanoiTowerLayout.ts    ← sizes of the Stand and the texts for the window
│   │       ├── PlayingMessage.tsx        ← title and message, above the Stand or on it
│   │       ├── MovedPanel.tsx            ← result, Next, Play again
│   │       ├── HanoiTowerPicture.tsx     ← picture for the card and details
│   │       └── HanoiTowerHowToPlay.tsx
│   ├── brick-breaker/
│   │   ├── brickBreakerGame.ts           ← implements the Game contract
│   │   ├── brickBreakerText.ts
│   │   ├── brickBreakerLevels.ts         ← Easy, Medium and Hard, with their Shapes, Paddle and Ball speed
│   │   ├── brickBreakerColors.ts         ← Brick and Board colors and level button colors
│   │   ├── shapes/                       ← the art: eight Shapes per level, for tall and wide windows
│   │   │   ├── brickShape.types.ts
│   │   │   ├── easyShapes.ts
│   │   │   ├── mediumShapes.ts
│   │   │   └── hardShapes.ts
│   │   ├── logic/                        ← pure functions, no React
│   │   │   ├── board.types.ts            ← also the measures of a Board
│   │   │   ├── pickShapes.ts             ← 3 different random Shapes
│   │   │   ├── buildBoard.ts             ← every Brick in place, from a plan
│   │   │   ├── findBoardWidth.ts         ← as wide as the window allows, within limits
│   │   │   ├── resizeBoard.ts
│   │   │   ├── findBrickPlace.ts
│   │   │   ├── findWaitingBall.ts        ← on the Paddle
│   │   │   ├── slidePaddle.ts
│   │   │   ├── aimBall.ts                ← a speed at an angle
│   │   │   ├── launchBall.ts
│   │   │   ├── moveBall.ts               ← everything that happens in a short time
│   │   │   ├── bounceOffPaddle.ts        ← and the help with the last Bricks
│   │   │   ├── hitBrick.ts
│   │   │   ├── findBricksLeft.ts
│   │   │   └── isBoardCleared.ts
│   │   ├── state/
│   │   │   ├── brickBreakerReducer.ts
│   │   │   └── useBrickBreakerSession.ts
│   │   └── components/
│   │       ├── BrickBreakerPlay.tsx      ← the whole play area
│   │       ├── Board.tsx                 ← the canvases, and playing on them
│   │       ├── paintBoard.ts             ← what the Bricks, the Paddle and the Ball look like
│   │       ├── ClearedPanel.tsx          ← result, Next, Do it again
│   │       ├── useBrickBreakerLayout.ts  ← sizes of the Board and the texts for the window
│   │       ├── BrickBreakerPicture.tsx   ← picture for the card and details
│   │       ├── BrickBreakerHowToPlay.tsx
│   │       └── BallFace.tsx              ← shapes only, for use inside an Svg
│   └── space-fighter/
│       ├── spaceFighterGame.ts           ← implements the Game contract
│       ├── spaceFighterText.ts
│       ├── spaceFighterLevels.ts         ← Easy, Medium and Hard, with their Waves and rules
│       ├── spaceFighterColors.ts         ← Sky colors and level button colors
│       ├── waves/                        ← nine Waves per level, for tall and wide windows
│       │   ├── wave.types.ts
│       │   ├── easyWaves.ts
│       │   ├── mediumWaves.ts
│       │   └── hardWaves.ts
│       ├── art/                          ← drawings that an Svg and the canvas can both show
│       │   ├── art.types.ts
│       │   ├── shapes.ts                 ← circles, lines and eyes
│       │   ├── alienArt.ts
│       │   ├── shipArt.ts
│       │   ├── flyingArt.ts              ← Goo, the Star, the burst and the heart
│       │   └── smallStars.ts             ← behind everything
│       ├── logic/                        ← pure functions, no React
│       │   ├── sky.types.ts              ← also the measures of the Sky
│       │   ├── pickWaves.ts              ← 2 random plain Waves, then one with a Big Alien
│       │   ├── buildSky.ts               ← every Alien in place, from a plan
│       │   ├── findSkyWidth.ts           ← as wide as the window allows, within limits
│       │   ├── resizeSky.ts
│       │   ├── findAlienPlace.ts         ← where an Alien is now, also in a Dive
│       │   ├── findAliensLeft.ts
│       │   ├── isWaveCleared.ts
│       │   ├── isShipWornOut.ts          ← the Life Bar is empty
│       │   ├── isNear.ts
│       │   ├── steerShip.ts
│       │   ├── startWave.ts
│       │   ├── moveSky.ts                ← everything that happens in a short time, with the next eight
│       │   ├── flyShip.ts
│       │   ├── zapUp.ts
│       │   ├── moveFlyingThings.ts       ← Zaps, Goo, Stars and bursts
│       │   ├── moveAliens.ts             ← Dives
│       │   ├── dropGoo.ts
│       │   ├── hitAliens.ts
│       │   ├── catchStars.ts
│       │   └── bumpShip.ts
│       ├── state/
│       │   ├── spaceFighterReducer.ts
│       │   └── useSpaceFighterSession.ts
│       └── components/
│           ├── SpaceFighterPlay.tsx      ← the whole play area
│           ├── Sky.tsx                   ← the canvas, and playing on it
│           ├── paintSky.ts               ← what everything in the Sky looks like
│           ├── WaveEndPanel.tsx          ← result, Next, Do it again, or Try again
│           ├── useSpaceFighterLayout.ts  ← sizes of the Sky and the texts for the window
│           ├── SpaceFighterPicture.tsx   ← picture for the card and details
│           ├── SpaceFighterHowToPlay.tsx
│           └── ArtShapes.tsx             ← shapes only, for use inside an Svg
└── shared/                               ← not specific to any game
    ├── art/                              ← shapes only, for use inside an Svg
    │   ├── paper.ts                      ← the paper that fills the play area, and the Sheet on it
    │   ├── sheetSize.ts                  ← the 400 by 400 that pictures are measured on
    │   ├── Mirrored.tsx                  ← shows left half shapes on the right half
    │   ├── Eye.tsx
    │   └── Stroke.tsx                    ← a line with round ends
    ├── theme/
    │   ├── theme.ts                      ← copied from .factory/ux/theme.ts
    │   ├── useWindowShape.ts             ← tall or wide, for the Game screen
    │   ├── useFluidSize.ts               ← sizes that grow with the window, between two limits
    │   └── useWideLayout.ts              ← true from 700 wide
    ├── components/
    │   ├── AppText.tsx                   ← Heading and Body text
    │   ├── AppButton.tsx                 ← the base of every visible button
    │   ├── RoundIconButton.tsx           ← Back and Stop
    │   ├── PrimaryButton.tsx             ← Start and Next
    │   ├── PlayAgainButton.tsx           ← text only, below Next at the end of a level
    │   ├── HowToPlayText.tsx             ← how to play, for games that need text only
    │   ├── chosenState.ts                ← tells screen readers which button is chosen
    │   ├── evenLines.ts                  ← keeps one word from being alone on the last line, web only
    │   ├── isTouchScreen.ts              ← which text to show, such as "drag" or "tap"
    │   ├── isUsingKeyboard.ts            ← whether focus should follow the game, web only
    │   └── icons/                        ← Back, Stop, Start, Star, Hint, Start over
    ├── game-layout/                      ← the Game screen of every game, see Game Layout in ux.md
    │   ├── useGameLayout.ts              ← sizes for the window, and the room left for the play area
    │   ├── GameLayout.tsx                ← places the top bar, message, play area and buttons
    │   ├── StackedGameLayout.tsx         ← the top bar with everything else below it
    │   ├── CenteredMessage.tsx           ← one line, for games with a single column
    │   ├── PlayTopBar.tsx                ← Stop, game status, count and round buttons
    │   ├── GameMessage.tsx               ← title and text
    │   ├── GameButton.tsx                ← the large buttons, such as Start over and Done
    │   └── EndButtons.tsx                ← Next and the smaller button below it
    ├── canvas/                           ← for games in constant motion
    │   ├── brush.types.ts                ← what a game paints with, the same on every platform
    │   ├── gameCanvas.types.ts
    │   ├── GameCanvas.tsx                ← Skia, on Android and iPhone. The only file that imports it
    │   ├── GameCanvas.web.tsx            ← the browser's own canvas
    │   └── useFrames.ts                  ← calls the game before each frame
    ├── steering/                         ← for games that slide something from side to side
    │   ├── useSteering.ts                ← drags it with a finger, or follows the mouse
    │   └── useSlideKeys.ts               ← and with the arrow keys, web only
    ├── drag/                             ← dragging next to tapping, for games made of buttons
    │   ├── useDrag.ts                    ← tells a drag from a tap, and follows one finger
    │   ├── findCenter.ts                 ← the middle of a view, on the screen
    │   ├── findClosest.ts                ← which place is closest to what is dragged
    │   ├── DraggedItem.tsx               ← what the finger drags, in front of everything
    │   └── dragCursor.ts                 ← mouse cursors, web only
    ├── motion/
    │   ├── FadeIn.tsx                    ← fades a screen in
    │   ├── useShake.ts                   ← shakes for each wrong answer
    │   ├── usePressFeedback.ts           ← how a button reacts to a press and the mouse
    │   └── useGameMotion.ts              ← durations and the reduced-motion guard
    ├── random/
    │   └── inRandomOrder.ts              ← shuffles a list
    ├── offline/
    │   └── keepWebAppOffline.ts          ← registers the service worker under `baseUrl`, web only
    ├── saved-progress/
    │   ├── savedProgress.types.ts
    │   ├── savedProgressStorage.ts       ← the only file that imports AsyncStorage
    │   └── SavedProgressContext.tsx      ← provider and useSavedProgress
    └── text/
        └── appText.ts                    ← English text for the app shell
```

## File Naming Conventions
- Components: `PascalCase.tsx`, one component per file, named after the file
- Hooks: `useSomething.ts`
- Everything else: `camelCase.ts`; types in `something.types.ts`
- Folders: `kebab-case`
- Route files follow Expo Router's rules
- Named exports everywhere, except routes, which need a default export

## Domain Boundaries
- `src/app` imports screens and `gamesDirectory`. It reads route parameters and passes them on.
- `src/screens` uses the Game contract only. It never imports from a specific game's folder.
- `src/games/<game>` imports from `shared` and `game.types.ts`. Games never import each other or screens.
- `src/shared` imports nothing from `app`, `screens` or `games`.
- `logic/` has no React, storage or timers. This keeps the rules easy to read and change.

`npx expo lint` checks the boundaries of `src/screens`, `src/games` and `src/shared`, including type-only imports. They are set in `eslint.config.js`, which reads the game folders from `src/games`, so a new game is covered without changing it. What `src/app` and `logic/` may contain is not checked by lint.

### The Game contract
Every game provides:

| Field | Meaning |
|---|---|
| `id` | Used in web addresses and saved progress, such as `block-swap`. Never change it after release |
| `name`, `shortDescription` | Text for the card and details |
| `Picture`, `pictureLabel` | Picture component and its screen-reader label |
| `isPictureDark` | Whether the picture's background is dark, so the status bar stays readable over it |
| `HowToPlay` | Component shown on Game Details. Receives the selected level |
| `levels` | Ordered list; each has an `id` (such as `3x3`) and a `name` (such as `3×3`). Optional `detail`: a smaller second line, such as `3 letters` under Easy. It can be one text, or one each for tall and wide windows |
| `levelColors` | Optional. Selected and unselected level button colors; the app's own if left out |
| `isBetterResult(next, best)` | Compares two results; for Block Swap, fewer moves wins |
| `formatBestResult(result)` | Optional. Short text for the level button. If left out, a finished level shows only a star |
| `Play` | Component that plays one level |

`Play` receives the level, the next level if there is one, and callbacks: `onFinish(result)`, `onNextLevel`, `onStop` and `onAllGames`. A game never navigates or saves by itself.

### Adding a game
1. Create `src/games/<new-game>/` that implements the contract.
2. Add one line to `gamesDirectory.ts`.

No changes to `screens` or `app` should be needed. Its Game screen uses `GameLayout`, and its buttons are built as described under Buttons.

## State Management
React only, no state library.

- **Play Session:** `useReducer` inside the game. For Block Swap it holds the starting arrangement, the current arrangement, the picked block and the move count. Solved is computed from the board, never stored. For Garden Maze it holds the Maze and the trail of Squares the Mouse has been in. What is visible, and whether the Cheese is found, are computed. For Word Mix it holds the 5 Words with their Mixes and Places, and which one is current. Solved and wrong are computed. Make the Number does the same with its 5 Puzzles and their Answers; what an Answer makes is also computed. Finish the Picture holds the Lines of the current Picture, whether it is finished, and the best Stars of each Picture so far. Connect the Dots holds how many Dots of the current Hidden Picture are joined, the wrong Dot, the Hint and where the finger is. Found is computed. Hanoi Tower holds the Peg of each Ring, the Moves, the picked up Ring, the Hint and whether the last Ring was too big. Whether the Tower is moved is computed. Brick Breaker keeps the moving Board outside React, because it changes on every frame. Its reducer holds the picked Shapes and what the texts and buttons show: which Board, whether the Ball waits, flies or the Board is cleared, the Bricks left and the Drops. Space Fighter does the same with its Sky: the reducer holds the picked Waves, which one is current, whether the Ship waits, flies, has cleared it or is worn out, the Aliens left, the Bumps and the Life Bar.
- **Saved Progress:** one context, loaded once at startup. Updates change memory first, then write to storage.
- **Selected level:** read directly from saved progress, so it is also right after Next. The first level if there is none.
- `onFinish` is called exactly once per solved board, finished Maze, fifth solved Word, fifth solved Puzzle, third finished Picture, third found Hidden Picture, moved Tower, third cleared Board or third cleared Wave.

## API Layer
None. The app makes no network requests, apart from the web version loading its own files.

## Testing
No automated tests: no test files, test libraries or test scripts. Each task is checked by the type check, build and lint, and by running the app.

## Styling
- React Native `StyleSheet`, declared at the bottom of the component file.
- Colors, fonts, radii and durations come from `theme.ts`; no raw color values in components, except inside block faces and pictures.
- Wide and stacked layouts use `useWideLayout`, not platform checks. The Game screen uses `useGameLayout`, which looks at the shape of the window.

## Canvas
For games where things move all the time. `architecture.md` says why there are two canvases.

- Paint with the `Brush` that `GameCanvas` passes to `onPaint`. Never import Skia in a game, or it gets into the web version.
- Keep what moves in a ref, change it in `useFrames`, and call `repaint()`. React must not render on every frame.
- Put what changes on every frame on its own canvas, on top of what changes now and then. If almost everything moves, as in Space Fighter, one canvas is enough.
- Make a `Stamp`, outside any component, of a drawing that is painted many times. Paths and Stamps are remembered, so never make new ones while playing.
- Slide things with `useSteering` and `useSlideKeys`, so that fingers, mouse and arrow keys work the same in every game.
- `useFrames` runs only while something moves.
- A change to `Brush` must be made in both canvases, and checked on a phone too.

## Buttons
Every visible button has the feedback described in ux.md. Never use a bare `Pressable` for one.

- On the Game screen, use `GameButton`, `EndButtons` or `RoundIconButton`.
- Elsewhere, use `PrimaryButton` or `RoundIconButton` if one fits.
- Otherwise build it on `AppButton`, which adds the feedback, color fades, focus ring and label. `style` is how it looks; `placeStyle` is its place among its neighbors, such as `flex`. A button with a fixed width needs that width in `placeStyle`, or it can be tapped across the whole row.
- Tiles that can be dragged use `usePressFeedback` directly: `pressHandlers` on the `Pressable`, and `pressStyle` on an `Animated.View` inside it.
- A bare `Pressable` with `useFocusRing` is only for invisible buttons over a drawing, such as `BlockButton`.

## Text
- App shell text lives in `appText.ts`; each game keeps its own text file.
- No user-facing text inside components, so languages can be added later.

## Open Questions
_None._
