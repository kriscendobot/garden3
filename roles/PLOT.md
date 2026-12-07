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
- `garden project add` fails on git's "dubious ownership" until the mirror is
  in `safe.directory`: run `GIT_DIR=/nonexistent git config --file
  "$HOME/.gitconfig" --add safe.directory <mirror>` from `scratch/`, since in
  the home root git trips on the `.git` tombstone.
