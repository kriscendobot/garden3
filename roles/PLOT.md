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
- In a slot, corepack's yarn fails with `Dynamic require of "util"` because
  the home's `package.json` makes Node treat it as ESM: copy
  `~/.cache/node/corepack/v1/yarn/<version>/yarn.js` to a `.cjs` file and run
  that. `/tmp` is not executable, so put any wrapper on `PATH` in `scratch/`.
- Before calling a red check pre-existing, compare it with sibling pull
  requests that actually ran it: change detection skips packages, so one
  green sibling proves nothing.
