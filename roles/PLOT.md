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

- Iron Horse (rust/engine) builds in a slot with no C toolchain: copy the
  Rust 1.91.1 toolchain from `/opt/garden/cap/rust` into `scratch/`, lay the
  `rust-std-1.91.1-x86_64-unknown-linux-gnu` tarball into it, and use zig
  0.14 (`zig cc -target x86_64-linux-gnu`) as `CC`, `CXX` and the cargo
  linker through a wrapper that drops cc-rs's `--target=` flag, with
  `CARGO_BUILD_TARGET=x86_64-unknown-linux-gnu` and `TMPDIR` in `scratch/`.
  The XS oracle needs `c/moddable` checked out at the gitlink: a `--depth 1
  --filter=blob:none` fetch with a sparse checkout of `xs/` is enough. A
  libFuzzer build also works: install the pinned nightly's `rustc`,
  `rust-std` and `cargo` dist tarballs into `scratch/nightly`, `cargo install
  cargo-fuzz` with the stable toolchain, and run `cargo fuzz build -s none
  --target x86_64-unknown-linux-gnu` from `ironhorse-fuzz/fuzz` with `zig c++`
  as the linker. About 15 minutes end to end on 32 cores (ih-sec-d6,
  2026-12-08).
- Git refuses to run anywhere under the slot's home because of the `.git`
  tombstone. Write `~/.gitconfig` by hand (a `[safe] directory = ...` entry
  for the garden's bare repository) and run `garden project add` from
  `scratch/`.
