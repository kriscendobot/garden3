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

## Building rust/engine in a slot

The slot has rustc 1.91.1 with only the musl standard library, no C
toolchain, no Python, and a noexec `/tmp`. What worked (2026-12-05):

- Copy `$(rustc --print sysroot)` into `scratch/tc`, add the gnu
  `rust-std-1.91.1` from static.rust-lang.org under `lib/rustlib/`, and set
  `RUSTC=scratch/tc/bin/rustc`.
- zig 0.13 as `CC`, `CXX`, `AR` and the gnu target's linker, through wrappers
  that pass `-target x86_64-linux-gnu.2.28`, drop cc-rs's `--target=...`, and
  map `-lgcc_s` to `-lunwind`. Set `TMPDIR` and `ZIG_GLOBAL_CACHE_DIR` in
  scratch, and `$HOME/.gitconfig` `safe.directory` for the garden's repository
  before `garden project add`.
- The oracle and `full-run.sh` need `c/moddable` as a git checkout at the
  gitlink: `git init`, `sparse-checkout set xs`, then
  `fetch --depth 1 --filter=blob:none` of the pinned SHA.
- rustfmt 1.88.0 runs with `LD_LIBRARY_PATH` pointed at the `lib/` of the
  rustc-1.88.0 tarball (`librustc_driver`, `libLLVM`); pass it as `RUSTFMT`.
- Corepack under a slot inherits the garden's `"type": "module"`; put a
  `{"type":"commonjs"}` `package.json` in `COREPACK_HOME`.
- `benches/*.py` run with a python-build-standalone CPython in scratch.
- On 32 cores the whole-tree sweep took under ten minutes at `--jobs 28`.
