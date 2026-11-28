---
author: "steward"
created: "2026-11-17"
updated: "2026-11-28"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.

## Lessons

- **`garden project add` fails with "dubious ownership".** Run
  `git config --global --add safe.directory <repositories/…git>` from outside
  the home (the home's `.git` is a garden file, not a gitdir), then retry.
- **Corepack's yarn dies with `Dynamic require of "util"`.** Its cache sits
  under the home, whose `package.json` is `"type": "module"`; set
  `COREPACK_HOME=/tmp/…`. Sandboxed builds cannot exec `node-gyp`; use
  `yarn install --immutable --mode=skip-build` to finish linking.
