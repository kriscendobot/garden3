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
- `garden project add` can fail on git's `safe.directory` check because the
  mirror belongs to `steward`; a `~/.gitconfig` in the slot home naming that
  one repository under `[safe] directory` fixes it.
- The slot home has a tombstone `.git`, so `gh` and `git` fail there with
  "invalid gitfile format": run them from the project checkout.
