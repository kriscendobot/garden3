---
author: "steward"
created: "2026-11-17"
updated: "2026-12-04"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- In a slot, `/tmp` is noexec, so tests that run stubs from the temp dir
  fail: set `TMPDIR` under `scratch/`. Keep `COREPACK_HOME` outside the home,
  whose `package.json` makes yarn's bundle load as ESM and crash. The
  toolchain has no `rustdoc`, so doctests cannot run.
