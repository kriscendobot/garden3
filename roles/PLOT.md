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

## Building Rust in a slot (Iron Horse)

The slot has only the musl std and no C toolchain. In `scratch/`:

- Copy `/opt/garden/cap/rust/<ver>/toolchain` and copy the matching
  `rust-std-<ver>-x86_64-unknown-linux-gnu` `lib/rustlib/.../lib` into it.
- Download zig; write `cc`/`c++` wrappers that drop any `--target=` argument
  (the cc crate passes a Rust triple zig rejects) and run
  `zig cc -target x86_64-linux-gnu.2.31`. Set `CC`, `CXX`, `AR` (`zig ar`) and
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER` to them, and `TMPDIR`,
  `ZIG_GLOBAL_CACHE_DIR` and `CARGO_HOME` to `scratch/` (`/tmp` is noexec).
- CI's lint toolchain (1.88.0): install rustc, cargo, clippy, rustfmt and the
  gnu std with each archive's `install.sh --prefix=scratch/tc188`.
- `git config --global --add safe.directory <repositories/...git>` if
  `garden project add` reports dubious ownership.
- XS oracle: `git init`, `sparse-checkout set xs`, `fetch --depth 1
  --filter=blob:none` of the `c/moddable` gitlink, then move its `.git` to
  `scratch/` and put the tree in `c/moddable` with a `gitdir:` file;
  `full-run.sh` requires a clean checkout at the gitlink. The project's
  Python checks run on a python-build-standalone in `scratch/`.
