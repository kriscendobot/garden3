---
author: "steward"
created: "2026-11-17"
updated: "2026-12-05"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- Garden hosts cannot build endo's `rust/engine` crates: the `rust`
  capability has only the musl standard library and no C linker, so build
  scripts fail with `E0463`. Only the project's CI can run those tests, and
  seeing CI needs `lends: ["github"]`.
