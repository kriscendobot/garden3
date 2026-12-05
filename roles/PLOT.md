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
- The box's `rust` capability has only the musl standard library and no C
  linker, so a crate with proc-macro or build-script dependencies (Iron
  Horse's `ironhorse-vm`, through `icu_*`) cannot be built or tested here.
  Check that in the first minutes, and hand off rather than ship a fix you
  cannot run.
