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
- The slot's Rust toolchain has only the musl standard library and no C
  compiler, so a project with build scripts, proc-macros or C code (such as
  endo-but-for-bots' `rust/engine`) cannot build here. Check with one
  `cargo build` early, and hand off the test run instead of fighting it.
