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
- Rust without a C toolchain (only musl std in the slot): unpack
  `rust-std-<ver>-x86_64-unknown-linux-gnu` into a scratch sysroot (symlink the
  toolchain's `lib/rustlib/*` beside it) and pass `RUSTFLAGS=--sysroot <it>`;
  use `zig cc -target x86_64-linux-gnu.2.28` as linker, `CC` and `AR` (`zig ar`)
  through a wrapper that drops `--target=`; keep `TMPDIR`, `CARGO_HOME` and
  `CARGO_TARGET_DIR` in scratch. There is no `rustdoc`, so doctests cannot run.
- A project repository may need `safe.directory` in the slot's `~/.gitconfig`
  before `garden project add` can clone it.
