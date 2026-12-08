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

## Lessons

- Building `rust/engine` in a slot (ih-cov-d5, 2026-12-08): copy
  `/opt/garden/cap/rust/1.91.1/toolchain` into `scratch/`, lay the gnu `rust-std` tarball's
  `lib/rustlib/x86_64-unknown-linux-gnu/lib` beside the musl one, and use zig 0.14 as `cc`,
  `c++`, `ar` and the cargo linker through a wrapper that drops `--target=` and passes
  `-target x86_64-linux-gnu`, with `CARGO_BUILD_TARGET=x86_64-unknown-linux-gnu` and
  `TMPDIR`, `CARGO_HOME`, `CARGO_TARGET_DIR` under `scratch/`. The release build of the
  test262 runner takes about four minutes, the whole-tree sweep at `--jobs 16` another
  four. `garden project add` needs `safe.directory` in `~/.gitconfig`, written with
  `git config --global` from a directory outside the home, because the home's `.git` is a
  tombstone.
