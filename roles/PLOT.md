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
- The slot's `rust` capability has only the musl std and no C linker, so a
  crate graph with proc-macros or build scripts (the ironhorse engine in
  `endojs/endo-but-for-bots`) does not build here; say so and hand off
  rather than hunt for a workaround.
