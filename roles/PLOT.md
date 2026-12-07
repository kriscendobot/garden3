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

## Rust in a slot without a C toolchain

The cap toolchain has only the musl standard library and no `rustdoc`. In
`scratch/`:

- Fetch `rust-std-<version>-x86_64-unknown-linux-gnu` and make a sysroot whose
  `lib/rustlib/x86_64-unknown-linux-gnu/` links its `lib` beside the cap
  toolchain's `bin` and `gcc-ld`, with the cap `librustc_driver`/`libLLVM` in
  `lib/`. Pass it with `RUSTFLAGS=--sysroot=<dir>`.
- Fetch zig; a wrapper running `zig cc -target x86_64-linux-gnu.2.28` (dropping
  `--target=` arguments) serves as linker, `CC` and `CXX`.
- Set `TMPDIR`, `CARGO_HOME` and `CARGO_TARGET_DIR` under `scratch/`, and
  `RUSTDOC` to the `rustdoc` in the same version's `rustc` component, or
  doc-tests stop `cargo test`.
- CI's pinned clippy and rustfmt install from their dist tarballs with
  `install.sh --prefix=<scratch dir>`.
- If `garden project add` fails on "dubious ownership", add the repository to
  `safe.directory` in your home's git config.
