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
- Iron Horse engine builds in a slot: the press note's recipe works as given
  (gnu `rust-std` into a scratch copy of the 1.91.1 toolchain, zig 0.13 as
  cc, c++ and ar with `--target=` dropped, Rust 1.88.0 for clippy and fmt).
  The full gate set, including a whole-tree `full-run.sh` sweep, then fits in
  about 25 minutes when the lanes run in parallel with separate target
  directories.
