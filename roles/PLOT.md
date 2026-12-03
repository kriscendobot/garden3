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
- The slot's Rust toolchain has only the musl standard library and there is
  no C compiler, so endo's `rust/engine` crates (and the XS oracle) cannot
  build here: check `ls $(rustc --print sysroot)/lib/rustlib` before planning a
  local cargo run, and hand off early if the host target's std is missing.
