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
- Slots have no Python. To exercise a project's Python gate, port the part you need
  to a Node script in `scratch/`, validate it against a known pass and a known failure,
  and report that the real gate did not run.
- `garden project add` can fail on git's "dubious ownership" check for the shared mirror;
  run `git config --file ~/.gitconfig --add safe.directory <mirror path>` from outside the
  home first. Branches in the mirror that are not in the checkout resolve by commit id.
