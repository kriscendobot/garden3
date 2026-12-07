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

## Building rust/engine in a slot (ih-perf-d3, 2026-12-07)

- Copy `/opt/garden/cap/rust/<ver>/toolchain` into `scratch/` and lay the
  `rust-std-<ver>-x86_64-unknown-linux-gnu` tarball into its `lib/rustlib/`;
  the tarball's dist directory is the date `channel-rust-<ver>.toml` names,
  not the compiler's date. zig 0.14 as `cc`, `c++`, `ar` and linker through a
  wrapper that drops `--target=` and passes `-target x86_64-linux-gnu`; set
  `CARGO_BUILD_TARGET=x86_64-unknown-linux-gnu`, `TMPDIR`, `CARGO_HOME` and
  the zig cache under `scratch/`. The five bench targets build in under a
  minute on the slot host.
- The slot's `.git` is a tombstone, so git refuses to run from the home:
  write `~/.gitconfig` (`safe.directory = *`) from another directory before
  `garden project add`, and run `git apply` on exported trees with
  `GIT_DIR=/nonexistent`.
- No Python in the slot: `benches/run.py`'s procedure is a short shell loop
  plus a median script; keep each bench run outside of any build.
