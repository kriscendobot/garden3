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
- Iron Horse engine work in a slot: the recipe in the job body works (1.91.1
  from /opt/garden/cap/rust plus the gnu rust-std, zig as cc and linker,
  1.88.0 from its dist tarball for clippy and fmt, all in scratch). A
  whole-tree test262 sweep takes about five minutes on 32 threads, so run it.
- Stack height is measured at the deepest leaf: a stack buffer in a helper
  called at the leaf of a key-listing recursion shows up even when the
  helper is never inlined.
