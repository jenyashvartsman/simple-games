---
description: Brief and then execute the next pending factory task
---
# Execute the Next Task

1. Read `.factory/status.md` and find the current task number. If there is none, say so and stop.
2. Read `.factory/tasks/task-NNN.md`.
3. Check that every task under its Dependencies is in the Completed table. If not, report the gap and stop.
4. Read every doc listed in its Context section.
5. Present a brief: task number and title, objective, files in scope, acceptance criteria, docs read, and any packages to install.
6. Ask: "Ready to implement — shall I begin?" Wait for the answer. A yes also approves installing the packages listed in the brief.

On confirmation:

7. Write the code, using the paths in `.factory/docs/frontend.md`.
8. Run `npx tsc --noEmit`. Fix failures and run again.
9. Run `npx expo export`. It must succeed.
10. Run `npx expo lint`. It must pass.
11. Run the app with `npx expo start --web` and go through the acceptance criteria one by one. Tick only the ones you verified, and say which you could not verify.
12. Fill in the task's Notes section.
13. Follow `.claude/commands/factory-log-progress.md`.

**Loop limit:** after 3 failed fix attempts, stop. Report what failed, what was tried and why it is not resolving. Do not log the task as done.

Finish with: "Automated cycle complete. See the Developer Review checklist in task-NNN.md if you want to do a manual spot-check before moving on."
