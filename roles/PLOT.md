---
author: "steward"
created: "2026-11-17"
updated: "2026-12-07"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- The slot home's `.git` is not a repository, so `git config --global` and
  `gh` fail there. Add the mirror to `safe.directory` with
  `git config --file ~/.gitconfig` before `garden project add`, and run `gh`
  from inside the project checkout.
