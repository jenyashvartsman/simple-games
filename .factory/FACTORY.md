# AI Factory — Simple Games

## What Is the AI Factory Method?
A structured way to build software with AI assistance:
- Docs keep the AI and developer on the same context at all times
- Skills are generated from the stack — real invocations, not placeholders
- Tasks are small, checkable units — no task starts until the previous is verified
- Logs create a traceable history of every factory order

---

## File Organization

### Directory Tree

```
<project-root>/
├── CLAUDE.md                    ← AI context file — auto-loaded every session
├── .claude/
│   └── commands/                ← factory skills, run as slash commands
│       ├── factory-next-task.md
│       ├── factory-run-tasks.md
│       ├── factory-build-game.md
│       ├── factory-log-progress.md
│       ├── factory-manage-tasks.md
│       ├── factory-customize.md
│       ├── factory-extract-template.md
│       ├── factory-run-build.md
│       └── factory-run-lint.md
└── .factory/
    ├── FACTORY.md               ← this file; factory process and structure reference
    ├── status.md                ← current project state dashboard
    ├── docs/                    ← living design documents (read before coding)
    │   ├── app.md               ← product vision — read first
    │   ├── architecture.md      ← stack and infrastructure decisions
    │   ├── ux.md                ← design language, screens, theme tokens
    │   ├── frontend.md          ← frontend conventions and folder structure
    │   ├── backend.md           ← backend conventions and layer architecture
    │   └── database.md          ← schema, migrations, delete strategy
    ├── tasks/                   ← numbered task files
    │   ├── task-TEMPLATE.md     ← blank schema; copy for every new task
    │   └── task-NNN.md          ← NNN = zero-padded 3-digit number (001, 002, ...)
    ├── ux/                      ← reference assets for the UX phase
    │   ├── theme.ts             ← design tokens for React Native (generated Phase 3)
    │   ├── links.md             ← per-screen reference links (optional)
    │   ├── palette.css          ← brand color overrides (optional — takes precedence)
    │   └── screens/             ← per-screen low-fidelity HTML mocks (optional)
    └── logs/
        └── factory.log          ← append-only order log
```

### Naming Conventions

- Docs → `kebab-case.md` — one concern per file (security.md, deployment.md)
- Tasks → `task-NNN.md` — number only, zero-padded 3 digits; title lives inside the file
- Skills → `factory-verb-noun.md` — action-first, kebab-case, always prefixed with `factory-`
- Logs → `factory.log` only — never create additional log files

### Rules for Adding New Files

- Docs — go in .factory/docs/; register in CLAUDE.md Active Docs + task-TEMPLATE.md Context checklist + FACTORY.md Directory Tree
- Tasks — go in .factory/tasks/; register in .factory/status.md Pending Tasks
- Skills — go in .claude/commands/ only; update FACTORY.md Directory Tree
- Logs — all entries go in .factory/logs/factory.log (append-only)
- Root — CLAUDE.md is the only factory file that lives here; never add other factory files to root

---

## Factory Phases

- Phase 0 — Bootstrap → scaffold dirs, stub files, factory.log
- Phase 1 — App Design → fill app.md (product vision, domain, features)
- Phase 2 — Architecture → fill architecture.md (stack, monorepo, infra)
- Phase 3 — UX → fill ux.md (design language, screens, theme tokens)
- Phase 4 — Frontend → fill frontend.md (structure, conventions, state)
- Phase 5 — Backend → fill backend.md (structure, layers, services)
- Phase 6 — Database → fill database.md (schema, migrations, seeds)
- Phase 7 — Discovery → lock scope decisions, record in factory.log
- Phase 8 — Skills → generate context file + stack-specific skills in .claude/commands/
- Phase 9 — Tasks → generate numbered task list from completed docs

---

## Task Execution Cycle (mandatory for every task)

1. Read .factory/status.md — identify the current task
2. Read .factory/tasks/task-NNN.md — load objective, scope, criteria
3. Read every doc in the task's Context section
4. Write all code
5. Run the type check — fix — run again — must be clean
6. Run build — must succeed
7. Run lint — must pass
8. Run the app and go through the acceptance criteria
9. Run factory-log-progress skill — append factory.log + advance status.md

Loop limit: Stop after 3 failed fix attempts. Escalate — never loop silently.

---

## Task Sizing

- Each game takes 1–3 tasks, depending on its complexity.
- Keep the total low: group related work instead of splitting it by file or layer.
- No automated tests are written for this app.

---

## Factory Log Format

.factory/logs/factory.log is append-only:

```
[YYYY-MM-DD] TASK-NNN | STATUS: done    | <summary>
[YYYY-MM-DD] TASK-NNN | STATUS: skipped | <reason>
[YYYY-MM-DD] TASK-NNN | STATUS: blocked | <blocker>
```
