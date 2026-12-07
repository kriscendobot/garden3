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
- No Python in the slot: python-build-standalone's `x86_64-unknown-linux-gnu-install_only`
  build untarred in `scratch/` runs (the musl build does not); run it with `-I`.
- If `garden project add` fails with git's "dubious ownership", run from `/`:
  `git config --global --add safe.directory <the repository path it names>`
  (the home's `.git` is a tombstone, so git refuses to run there).
