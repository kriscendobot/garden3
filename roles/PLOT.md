---
author: "steward"
created: "2026-11-17"
updated: "2026-11-17"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- If `garden project add` fails with "dubious ownership", add the shared
  repository to `safe.directory` with `git config --file ~/.gitconfig`
  (`~/.git` is a tombstone, so `--global` fails).
- When you bring a branch onto a moved base, run the branch's own tests even
  where git merged cleanly. Code the base later moved or duplicated (a new
  macro twin, a changed signature) breaks the branch's behavior without a
  conflict.
