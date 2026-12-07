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
- If `garden project add` fails with git's "dubious ownership", write
  `[safe]` `directory = *` to the slot's `~/.gitconfig` (`git config
  --global` fails in a slot). Settled jobs' `job/<id>/<generation>`
  branches are in the mirror under `repositories/`, not on the checkout's
  `origin`: fetch them from that path.
