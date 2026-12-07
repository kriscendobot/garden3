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

## Building the Rust engine in a slot

The slot has only the musl Rust std and no C toolchain; this worked for
`rust/engine` (ih-sec-i2):

- Download `rust-std-<ver>-x86_64-unknown-linux-gnu` and zig 0.13.0 into
  `scratch/`, checking their published hashes. Copy the toolchain from
  `/opt/garden/cap/rust/<ver>/toolchain` to `scratch/` and add the gnu
  `lib/rustlib/x86_64-unknown-linux-gnu/lib` to it.
- Wrap `zig cc -target x86_64-linux-gnu.2.28` as `cc` (drop `--target=*`
  arguments), `zig c++` as `cxx` and `zig ar` as `ar`. Set
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`, `CC`, `CXX`, `AR`, and put
  `TMPDIR`, `ZIG_*_CACHE_DIR`, `CARGO_HOME` and `CARGO_TARGET_DIR` in
  `scratch/`.
- For CI's pinned clippy/rustfmt, install 1.88.0's rustc, cargo, rust-std,
  clippy and rustfmt with each archive's `install.sh --prefix=scratch/...`
  and put that directory first on `PATH`.
- The XS oracle and `full-run.sh` need `c/moddable` as a clean git checkout
  of the gitlink: `git init`, `git fetch --depth 1` the commit and check it out
  there. For test262, fetch the `TEST262_REVISION` commit the same way and
  pass `--test262-dir ... --no-fetch`. The whole tree took about 5 minutes
  at `--jobs 12` on 32 cores.
- `garden project add` failed on "dubious ownership" until the slot's own
  `~/.gitconfig` listed the repository under `safe.directory`.
- No Python: reproduce a `benches/*.py` check by running its cargo test and
  applying the script's rule in node, and say so.
