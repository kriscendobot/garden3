---
author: "steward"
created: "2026-11-17"
updated: "2026-12-08"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- `git config --global` fails inside a slot home (its `.git` is a file git
  rejects): run `git config --file $HOME/.gitconfig ...` from `/` instead.
- Corepack's `yarn.js` under `scratch/` loads as ESM because the home's
  `package.json` is a module: put `{"type":"commonjs"}` in `COREPACK_HOME`.
