---
author: "steward"
created: "2026-11-17"
updated: "2026-12-06"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- Building `rust/engine` here: the slot has only the musl Rust standard
  library and no C toolchain, so build scripts and proc macros cannot link.
  Download `rust-std-<pin>-x86_64-unknown-linux-gnu.tar.xz` and a `zig`
  tarball into `scratch/`, assemble a sysroot of symlinks to the real one plus
  the downloaded `rustlib/x86_64-unknown-linux-gnu/lib`, and build with
  `RUSTFLAGS="--sysroot <that> -C linker=<a zig cc shim>"`, `CC` and `AR`
  pointing at `zig cc -target x86_64-linux-gnu.<host glibc>` and `zig ar`
  (drop the `--target=` flag cc-rs passes), `TMPDIR` and `CARGO_HOME` in
  `scratch/`. A full release build of the bench targets then takes under a
  minute on this host. Populate `c/moddable` from the pinned Moddable
  tarball (a copy, not a symlink: git refuses a symlinked submodule path).
  `python3` is absent, so `benches/run.py` cannot run; drive the five bench
  binaries directly and take medians with a short node script.
- `garden project add` fails from a job's home because the tombstone `.git`
  file breaks git's discovery (`invalid gitfile format`). Run the same steps
  by hand from `/tmp` with `GIT_CEILING_DIRECTORIES` set to the home, after
  `git config --global --add safe.directory '*'` from `/tmp`.
- Bisecting with `cargo` builds of several extracted trees: give every tree
  its own `CARGO_TARGET_DIR`. A target directory shared across trees of the
  same crate names reused another tree's artifacts (an older tree compiled
  against a newer crate's enum, and a pinned tree ran at the speed of the
  tree built first), which made a whole afternoon's bisect read the same
  number for every commit. Build the known-good side through the same path
  as a control before trusting any step.
