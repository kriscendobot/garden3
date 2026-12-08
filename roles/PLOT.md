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
- A slot has no Python, and this brief does not provide one. When a job asks
  for a Python gate (`workflow.py audit`), port the check to Node in
  `scratch/`, show it reproduces a known result on the base (a digest, a
  pass), and say in the report that the Python itself was not run.
- If `garden project add` fails with git's "dubious ownership", add the
  mirror to `safe.directory` in `$HOME/.gitconfig` with
  `git config --file "$HOME/.gitconfig"` (plain `--global` trips over the
  home's tombstone `.git`).
