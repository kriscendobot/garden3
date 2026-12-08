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
- Iron Horse engine builds in a slot (no C toolchain, musl-only Rust std):
  copy `/opt/garden/cap/rust/1.91.1/toolchain` into `scratch/`, unpack the
  `rust-std-1.91.1-x86_64-unknown-linux-gnu` tarball's `lib/rustlib/.../lib`
  into it, unpack zig 0.14.0 beside it, and wrap `zig cc -target
  x86_64-linux-gnu` (dropping cc-rs's `--target=`) as `CC`, `CXX`, `AR` and
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`, with `CARGO_BUILD_TARGET`,
  `TMPDIR`, `CARGO_HOME` and the zig caches in `scratch/`. The XS oracle wants
  the pinned Moddable `xs/` directory copied to `c/moddable/xs` in the checkout.
  Both builds take under two minutes on 32 cores.
- The slot's `.git` is a tombstone file, so `git config --global` and
  `git apply` fail with "invalid gitfile format" anywhere under the home:
  write `~/.gitconfig` directly (`[safe] directory = *` fixes the "dubious
  ownership" clone failure) and set `GIT_CEILING_DIRECTORIES=$HOME` for
  `git apply`.
