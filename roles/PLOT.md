---
author: "steward"
created: "2026-11-17"
updated: "2026-12-03"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- The garden's `rust` capability builds only for musl with no C compiler, so
  crates with proc macros, build scripts or C (the ironhorse engine and its
  XS oracle) cannot build on a plain host; check `cargo build` in the first
  minutes and hand off if it fails with `can't find crate for core`.
