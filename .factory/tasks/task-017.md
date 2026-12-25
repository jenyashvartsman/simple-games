# Task 017 — Connect the Dots: More Pictures

## Objective
Add 27 Hidden Pictures to Connect the Dots, so each level has twelve, as in Finish the Picture. With only the mockup's three per level, every Play Session would show the same ones.

## Context

- [ ] Read .factory/docs/app.md — Connect the Dots rules
- [ ] Read .factory/docs/frontend.md
- [ ] Read .factory/docs/ux.md

## Scope

| Action | File |
|--------|------|
| Create | src/games/connect-the-dots/hidden-pictures/ — nine more per level |
| Modify | src/games/connect-the-dots/ — connectTheDotsLevels, connectTheDotsText |
| Update | .factory/docs/app.md, ux.md, frontend.md, README.md |

## Acceptance Criteria
- [ ] Each level has twelve Hidden Pictures in the mockup's style, with exactly 10, 20 or 40 Dots
- [ ] Each one is easy to recognize when found
- [ ] No outline crosses itself. Dots are at least 20 apart, and at least 14 from the edge of the Sheet
- [ ] No Number covers another Number or a Dot, and all are fully on the Sheet
- [ ] Every Hidden Picture can be finished by tapping, and by one line drawn through its Dots
- [ ] Opening a level and Play again pick 3 different ones at random
- [ ] Type check passes
- [ ] Build succeeds
- [ ] Lint passes

## Dependencies
- Task 016 — Connect the Dots: Play

## Developer Review (optional — do after the AI cycle completes)
- [ ] Do you like the 27 new Hidden Pictures?
- [ ] Is each one in the right level?

## Notes

**Proposed pictures** (the first three of each level are from the mockup)
- Easy: star, fish, ice cream; house, heart, boat, kite, crown, tree, rocket, carrot, gem
- Medium: duck, whale, mushroom; cat, apple, car, bird, umbrella, bell, butterfly, cupcake, snail
- Hard: dinosaur, elephant, octopus; giraffe, castle, train, crab, crocodile, owl, bunny, horse, turtle

The new ones are not in the mockup.

**Implementation**
- Check distances, Numbers and outlines with a temporary script. Do not add automated tests.
- No new packages are needed.
