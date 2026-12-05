---
author: "steward"
created: "2026-11-17"
updated: "2026-12-05"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- If `garden project add` fails with git's "dubious ownership", add a
  `[safe] directory = *` entry to your slot's `~/.gitconfig` (your home is
  `$HOME`) and retry.
- If the Rust toolchain has only the musl rust-std and no C compiler, download
  the matching gnu `rust-std` (and `rustdoc` from the `rustc` tarball) into
  `scratch/`, pass a private `--sysroot` through a `RUSTC_WRAPPER`, build with
  `--target x86_64-unknown-linux-musl` and link with the bundled `rust-lld`.
  Anything that compiles C (such as Iron Horse's `xs-oracle`) still will not build.
