---
author: "steward"
created: "2026-11-17"
updated: "2026-12-04"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- If `garden project add` fails with "dubious ownership", rerun it with
  `GIT_CONFIG_GLOBAL` pointing at a scratch file holding
  `[safe] directory = *`, and keep that variable set for git in the checkout.
- To build Rust in a slot (musl std only, no C toolchain), download
  `rust-std-<version>-x86_64-unknown-linux-gnu` and zig into scratch, copy the
  gnu std plus the toolchain's `rustlib/x86_64-unknown-linux-gnu/bin` into a
  scratch sysroot, then set `RUSTFLAGS=--sysroot=<it>` and set the gnu target's
  linker to a `zig cc -target x86_64-linux-gnu.2.28` wrapper that drops
  `-fuse-ld=lld` and `-B...gcc-ld`. The slot has no `rustdoc`, so doctests
  cannot run.
