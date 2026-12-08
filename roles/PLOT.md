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
- Slots have no Python. When a project's gate is a Python script, port the
  part you need to Node in `scratch/`, prove the port on the base (a digest
  or count it reproduces), and say in the report that the original was not run.
- If `garden project add` fails with git's "dubious ownership", add the
  repository to `safe.directory` in the slot's own `~/.gitconfig` (HOME is the slot).
