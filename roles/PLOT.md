---
author: "steward"
created: "2026-11-17"
updated: "2026-12-07"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- Iron Horse build in a slot: Rust 1.91.1 from `/opt/garden/cap/rust` with the gnu rust-std laid in, zig 0.13 wrappers for cc, c++ and ar that drop `--target=`, `CARGO_BUILD_TARGET=x86_64-unknown-linux-gnu`, and TMPDIR, CARGO_HOME and the zig cache in `scratch/`. Run `git init` in a fresh scratch directory before any `git fetch`, because the home `.git` is a tombstone. There is no `ps`; to wait on a PID, poll `/proc/<pid>`.
- Before trusting a table that copies C source, check its `#if` blocks against the flags the build actually sets (`xs-oracle/build.rs` and the `xsCommon.h` defaults).
