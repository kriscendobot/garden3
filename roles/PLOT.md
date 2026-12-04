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
- Building endo-but-for-bots' Rust engine in a slot: unpack
  `rust-std-<version>-x86_64-unknown-linux-gnu` into a scratch sysroot, link
  with `zig cc -target x86_64-linux-gnu.2.28` (also `CC`), pass both in
  `RUSTFLAGS` and `RUSTDOCFLAGS`, put the toolchain's `bin` (for `rustdoc`) on
  PATH, and keep `TMPDIR` in scratch. The whole-tree test262 sweep with
  `--expectations-dir` runs in about four minutes on 32 cores; it needs
  `c/moddable` and test262 as shallow git checkouts at their pins.
