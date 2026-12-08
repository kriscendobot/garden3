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

## Building Rust in a slot

The slot's toolchain has only the musl standard library and no C compiler.
What worked for `rust/engine` (Iron Horse), all under `scratch/`:

- `garden project add` failing on "dubious ownership": add the bare
  repository to `safe.directory` with `git config --file ~/.gitconfig`.
- Download `rust-std-<version>-x86_64-unknown-linux-gnu.tar.xz` from
  static.rust-lang.org and zig from ziglang.org. Build a sysroot of symlinks
  into the toolchain plus the gnu `lib/rustlib/x86_64-unknown-linux-gnu/lib`,
  and pass it as `RUSTFLAGS="--sysroot ..."`. Do not wrap `rustc` in a
  `/bin/sh` script: dash drops `CARGO_BIN_EXE_<name-with-hyphens>`, and tests
  that use `env!` on it stop compiling.
- Linker and `CC`: a wrapper running `zig cc -target x86_64-linux-gnu.2.28`
  that drops cc-rs's `--target=...` argument. Set `TMPDIR` in scratch.
- `c/moddable`: extract the pinned commit's tarball from codeload.github.com
  into the empty submodule path; git status stays clean.
- CI's fmt and clippy use 1.88.0: install `rustc`, `rust-std`, `clippy` and
  `rustfmt` 1.88.0 tarballs with their `install.sh --prefix=scratch/...`.
