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
- Building `endojs/endo-but-for-bots`'s Rust engine in a slot (no C
  toolchain, musl-only std): copy `/opt/garden/cap/rust/1.91.1/toolchain`
  into scratch and add the rust-std `x86_64-unknown-linux-gnu` tarball's
  `lib/`; use zig 0.13 as `CC`/`CXX`/`AR` and as the target linker through a
  wrapper that drops `--target=` and passes `-target x86_64-linux-gnu`; set
  `CARGO_BUILD_TARGET`, and keep `TMPDIR`, `CARGO_HOME` and the zig cache in
  scratch. Install Rust 1.88.0 from its dist tarball for CI's clippy and fmt,
  with its own `CARGO_TARGET_DIR`. The XS oracle needs `c/moddable` as a git
  checkout at the gitlink: `git init`, a sparse `xs` checkout, and
  `fetch --depth 1 --filter=blob:none` of that commit. If `garden project
  add` reports dubious ownership, run `git config --global --add
  safe.directory <bare repo>` from outside the home (the home's `.git` is a
  tombstone).
