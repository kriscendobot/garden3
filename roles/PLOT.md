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
- Iron Horse builds in a slot: copy `/opt/garden/cap/rust/1.91.1/toolchain`
  into `scratch/`, lay the `rust-std-1.91.1-x86_64-unknown-linux-gnu` lib dir
  into it, and use zig 0.13 as cc/c++/ar/linker through wrappers that drop
  `--target=` and pass `-target x86_64-linux-gnu`, with
  `CARGO_BUILD_TARGET=x86_64-unknown-linux-gnu` and TMPDIR, CARGO_HOME and
  zig caches in `scratch/`. Install Rust 1.88.0 from its dist tarball for
  fmt and clippy, with its own `CARGO_TARGET_DIR`. `full-run.sh` takes about
  5 minutes on 32 cores with `--jobs 16`.
