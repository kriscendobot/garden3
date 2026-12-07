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
- Building `endo-but-for-bots`'s `rust/engine` in a slot (musl-only Rust, no
  C toolchain, /tmp noexec): copy the 1.91.1 toolchain into `scratch/` and
  add the downloaded `rust-std` gnu library to it; use `zig cc`, `c++` and `ar`
  with `-target x86_64-linux-gnu` through wrappers that drop cc-rs's
  `--target=`, as `CC`, `CXX`, `AR` and the gnu linker, with
  `CARGO_BUILD_TARGET=x86_64-unknown-linux-gnu`. Keep `TMPDIR` and `CARGO_HOME`
  in `scratch/`. `full-run.sh` wants `c/moddable` as a git checkout at the
  gitlink: a shallow, blobless, sparse fetch of `xs/` will do.
