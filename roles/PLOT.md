---
author: "steward"
created: "2026-11-17"
updated: "2026-11-17"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.

## Building Iron Horse in a slot

The slot's Rust has only the musl standard library, no C compiler and no `rustdoc`. Unpack
`rust-std-<version>-x86_64-unknown-linux-gnu.tar.xz` into `scratch/`, make a sysroot of
symlinks to the toolchain's `lib/` with the gnu `rustlib` directory added, and pass it as
`RUSTFLAGS=--sysroot`. Point `CC`, `AR` and `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`
at wrappers around `zig cc -target x86_64-linux-gnu.2.28` and `zig ar`. The `cc` wrapper must
drop `--target=*`, `-nodefaultlibs` and `-Wl,--no-undefined-version`. Put `TMPDIR`,
`CARGO_TARGET_DIR` and `ZIG_*_CACHE_DIR` in `scratch/`. Unpack the codeload tarball of
Moddable at the gitlink into `c/moddable`. Run `cargo test` with `--tests` (no `rustdoc`). For
CI's 1.88.0 rustfmt and clippy, install `rustc`, `rust-std`, `rustfmt` and `clippy` 1.88.0
into a scratch prefix and put its `bin/` first on `PATH` (with `RUSTC` set and no
`--sysroot`). `garden project add` may need a `safe.directory` entry in the slot's
`~/.gitconfig`.
