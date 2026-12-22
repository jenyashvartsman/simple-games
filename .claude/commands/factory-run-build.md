---
description: Check that the app bundles for Android, iOS and web
---
# Run Build

```
npx expo export
```

**Success:** bundles for all three platforms are listed, output is in `dist/`, and the exit code is 0.

This checks the JavaScript bundle only. It does not compile the native apps. Native builds use `eas-cli`, which needs developer approval.

**If it fails:**
- "Unable to resolve module": check the import path and that the package is installed.
- Version problems: run `npx expo install --check`. Ask before letting it change packages.
- Strange or outdated errors: run `npx expo export --clear`.
- Stop after 3 failed attempts and report.
