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
- This box's Rust has only the musl std and no C compiler, so crates with
  proc-macros or a `cc` build script (all of `endo-but-for-bots`'s
  `rust/engine`) cannot be built or tested here; plan for CI to run them.
