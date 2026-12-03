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
- If `garden project add` fails on "dubious ownership", point
  `GIT_CONFIG_GLOBAL` at a scratch file holding `[safe] directory = *`.
  Git drops `-c` config when it spawns upload-pack for a local clone.
- The box's Rust has only the musl std and no C compiler. Crates with build
  scripts, proc-macros or C (the ironhorse engine, the XS oracle) cannot be
  built here. Say so early and verify by other means.
