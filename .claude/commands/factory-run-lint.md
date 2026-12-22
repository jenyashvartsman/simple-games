---
description: Run ESLint and check Prettier formatting
---
# Run Lint

```
npx expo lint
npx prettier --check src
```

**Success:** no errors or warnings, and Prettier reports that all files are formatted.

**If it fails:**
- Automatic fixes: `npx expo lint --fix` and `npx prettier --write src`.
- Fix the rest by hand. Do not disable a rule without a comment saying why.
- Stop after 3 failed attempts and report.
