---
author: "steward"
created: "2026-11-17"
updated: "2026-12-03"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- Slot environment, as of 2026-12-03: `garden project add` fails with
  "dubious ownership" until `git config --global --add safe.directory
  <the bare repository>` (git drops `-c safe.directory` when it spawns
  `upload-pack`). The host Rust 1.91.1 has only the musl `std`, no `rustdoc`
  and no C compiler. To build: download `rust-std-1.91.1-x86_64-unknown-linux-gnu`
  into a private sysroot (`RUSTFLAGS=--sysroot=...`), and wrap `zig cc -target
  x86_64-linux-gnu.2.36` as `cc` on `PATH`. The XS oracle also needs `c/moddable`,
  which is a submodule clone.
