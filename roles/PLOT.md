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
- Before a Rust job, check that `rustc` has the gnu std
  (`ls $(rustc --print sysroot)/lib/rustlib/x86_64-unknown-linux-gnu/lib`) and
  that `cc` exists. The base `rust` capability carries only musl, so
  `rust/engine` in endo-but-for-bots cannot build without them. Say so early
  and hand off.
