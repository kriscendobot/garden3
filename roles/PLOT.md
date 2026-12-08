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
- To read a failed CI job log, `gh api --allow-escape-sequences repos/<org>/<name>/actions/jobs/<id>/logs` and strip the color codes; without the flag `gh` prints nothing useful, and `gh run view --log-failed` is unreadable while any re-run is in progress.
