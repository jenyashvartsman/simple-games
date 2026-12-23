# Simple Games — Project Context

This file is loaded by your AI assistant each session.

## Project
Simple Games is a small collection of simple games for kids aged 4–10, on Android, iPhone, tablets and the web. A child opens the app and plays: no subscription, no ads, no unsafe clicks, no sign-up, no tracking, and it works offline. The youngest players cannot read, so pictures and color carry the meaning. v1 has two games, **Block Swap** and **Garden Maze**, and is built so more can be added.

Stack: React Native + Expo (TypeScript), Expo Router, AsyncStorage. No backend.

## AI Factory Method
- Docs define context and decisions (.factory/docs/)
- Tasks are numbered, small, checkable units (.factory/tasks/)
- A factory log tracks every completed task (.factory/logs/factory.log)
- Skills automate repetitive factory operations (.claude/commands/)

## Active Docs

| Domain | File |
|--------|------|
| Product | .factory/docs/app.md — read first |
| Architecture | .factory/docs/architecture.md |
| UX | .factory/docs/ux.md |
| Frontend | .factory/docs/frontend.md |
| Backend | .factory/docs/backend.md — there is none, and why |
| Database | .factory/docs/database.md — saved progress format |

## UX References

| File | Description |
|------|-------------|
| .factory/ux/theme.ts | Design tokens, copied into the app by Task 001 |
| mockups/Init.html | App shell mockup with placeholder games |
| mockups/game-1.html | Block Swap mockup, all board sizes. Wins where the two differ |
| mockups/game-2.html | Garden Maze mockup, all levels |

The mockups are large bundled exports. Open them in a browser; do not read them whole as text.

## Hard Product Rules
- No network requests at runtime, apart from the web version loading its own files.
- No analytics, ads, crash-reporting or tracking libraries, and no `expo-updates`.
- No links that leave the app. The contact email is plain text.
- Nothing that identifies a child is ever stored.

## Core Development Rule — Domain-Focused Code
Name code after the concepts in app.md:
- **Shell:** Games Directory, Game, Level, Play Session, Result, Saved Progress
- **Block Swap:** Board, Block, Block Color, Swap, Move
- **Garden Maze:** Maze, Square, Passage, Wall, Mouse, Cheese, Step

No generic names: no DataService, ItemList, handleSubmit, processData.
Game rules live in `src/games/<game>/logic/` as pure functions, never in components or routes.
Shell code never contains the rules of a specific game.
This applies from Task 001 onwards and is never relaxed.

## AI Autonomy

The AI may run the following without asking.

### Check & Build
| Command | When to use |
|---------|------------|
| `npx tsc --noEmit` | After every code change |
| `npx expo export` | Build check, after the type check passes |
| `npx expo lint` | After the build passes |
| `npx expo start --web` | To check a screen in the browser; stop it afterwards |

### File Operations
Read and write any file in the workspace: source code, docs, task files, status.md, factory.log.

### Requires Developer Approval
- Installing or removing packages. Ask once per task, listing them all
- Any `eas-cli` command: it uses an online account and may cost money
- Publishing or deploying anything
- Destructive git operations (reset --hard, force push, branch delete)
- Any command not listed above that changes files outside the workspace or contacts an outside service

## Task Rules
- Tasks live in .factory/tasks/task-NNN.md
- Each game takes 1–3 tasks, depending on complexity
- Do not write automated tests or add test libraries
- Execute one task at a time
- Do not start a task without reading its file
- Mark completion in .factory/status.md and append to factory.log

## Task Execution Cycle
1. Write code
2. Run the type check
3. Fix any failures and run it again — must be clean
4. Run build — must succeed
5. Run lint — must pass
6. Run the app and go through the acceptance criteria

A task is not complete until the type check, build and lint all pass.

Loop limit: if fix → recheck repeats 3 times without resolving, stop. Report what failed, what was tried, and why it is not resolving. Never loop silently.

## Factory Log Rule
Every completed task adds one line:
`[YYYY-MM-DD] TASK-NNN | STATUS: done | <one-line summary>`

## Status Dashboard
Current state: .factory/status.md
