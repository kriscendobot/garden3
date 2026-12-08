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
- Rust in a slot: copy `$(rustc --print sysroot)` to `scratch/`, add
  `rust-std-<version>-x86_64-unknown-linux-gnu` from static.rust-lang.org to it,
  and link with a `zig cc -target x86_64-linux-gnu.2.28` wrapper set as `CC` and
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`; set `TMPDIR` in `scratch/`.
  If `garden project add` hits git's dubious-ownership check, point
  `GIT_CONFIG_GLOBAL` at a scratch file holding `safe.directory = *`.
