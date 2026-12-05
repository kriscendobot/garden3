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
- If Rust builds fail with "can't find crate for `std`" and then "linker
  `cc` not found", the Rust capability has only the musl standard library
  and the host has no linker. Download the matching official
  `rust-std-<version>-x86_64-unknown-linux-gnu` into `scratch/sysroot` and
  build with `RUSTFLAGS=--sysroot=...`, with a `cc` on `PATH` that runs
  `zig cc -target x86_64-linux-gnu.2.28`. The capability has no `rustdoc`
  either, so doctests cannot run: pass `--lib --bins --tests`.
