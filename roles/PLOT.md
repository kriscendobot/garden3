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

## Building Iron Horse and the XS oracle in a slot

The slot has no C toolchain, no Python and only the musl Rust standard library.
What worked (2026-12-05, about ten minutes):

- `garden project add` failed on git's "dubious ownership" of the garden's repository;
  a `~/.gitconfig` with `[safe] directory = *` (your home is the slot) fixed it.
- Copy `/opt/garden/cap/rust/1.91.1/toolchain` into `scratch/` and add the
  `rust-std-1.91.1-x86_64-unknown-linux-gnu` tarball's `lib/rustlib/x86_64-unknown-linux-gnu/lib`.
- Download zig 0.14.1; wrap `zig cc -target x86_64-linux-gnu.2.28` as `CC` and as
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`, mapping `-lgcc_s` to `-lunwind` and
  dropping `-Wl,-znostart-stop-gc`; `zig ar` as `AR`. Set `TMPDIR` and `ZIG_GLOBAL_CACHE_DIR`
  under `scratch/`.
- Unpack the Moddable pin's GitHub tarball
  (`codeload.github.com/Moddable-OpenSource/moddable/tar.gz/<sha>`) into `c/moddable`.
- CI's rustfmt and clippy are 1.88.0: install the 1.88.0 `rustc`, `rust-std`, `cargo`,
  `clippy` and `rustfmt` tarballs into one prefix with each one's `install.sh --prefix=`.
- `run.py` and the other bench scripts are Python and cannot run in the slot.
