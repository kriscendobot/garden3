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
- Rust engine jobs here (2026-12): if `garden project add` fails on "dubious
  ownership", rerun it with `GIT_CONFIG_GLOBAL` naming a scratch file that sets
  `safe.directory = *`. The `rust` capability has only musl `rust-std`, no
  `rustdoc` and no C compiler, and `/tmp` is `noexec`. Use a scratch
  `--sysroot` with the gnu `rust-std`, `zig cc` as `cc`, and `TMPDIR` in
  scratch, and say so in the report.
