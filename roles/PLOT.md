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
- Building `rust/engine` in a slot (musl-only std, no C toolchain): copy the
  sysroot into `scratch/`, add the matching
  `rust-std-<version>-x86_64-unknown-linux-gnu` from static.rust-lang.org, and
  use zig as `CC`, `CXX` and the linker through a wrapper that drops the
  `--target=` flag the `cc` crate passes. Keep `TMPDIR`, `CARGO_HOME` and
  `CARGO_TARGET_DIR` under `scratch/`. Run `git config --global` from `/`: the
  home's `.git` is a tombstone file.
- In `rust/engine`, moving any charge is a meter release
  (`ironhorse-meter/src/releases.rs`): follow the last `feat(ironhorse-meter)!`
  commit and its identity restamp. `golden_computrons` stops at the first bad
  row, so rerun it after each restamp.
