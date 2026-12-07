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

## Building Iron Horse in a slot

The slot's Rust has only the musl standard library and no C toolchain, and
`/tmp` is noexec. What worked (2026-12-07, Rust 1.91.1):

- Download `rust-std-<ver>-x86_64-unknown-linux-gnu.tar.xz` and zig into
  `scratch/`, check both hashes, and build a scratch sysroot: copy the
  toolchain's `bin/` and its `lib/*.so*` (rustc finds its sysroot from the
  real path of `librustc_driver`, so symlinks do not work), symlink the rest
  of `lib/rustlib`, and add the gnu `lib/rustlib/x86_64-unknown-linux-gnu/lib`.
- Linker, `CC` and `CXX`: a wrapper running `zig cc -target
  x86_64-linux-gnu.2.28` (and `zig c++`) that drops `--target=*`; set
  `TMPDIR` and `ZIG_GLOBAL_CACHE_DIR` under `scratch/`.
- `full-run.sh` wants `c/moddable` as a clean git checkout at the gitlink:
  `git init`, sparse-checkout `/xs/`, `fetch --depth 1 --filter=blob:none`
  the pinned commit, and move it into `c/moddable`. Commits need a local
  `user.name`/`user.email` in the checkout, and `garden project add` needs
  `safe.directory` in `~/.gitconfig`.
- There is no Python: port what a `benches/*.py` gate compares, and say so.
