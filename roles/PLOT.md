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

The slot has no C toolchain and only the musl standard library for a gnu host
rustc; this is what worked for `rust/engine` (2026-12-08):

- `garden project add` fails with "dubious ownership" until
  `GIT_CONFIG_GLOBAL` names a file in `scratch/` holding
  `[safe] directory = *` (`git config --global` fails on the home's
  tombstone `.git`).
- Make a sysroot in `scratch/`: symlink the toolchain's `lib/*` and
  `lib/rustlib/*`, add `rust-std-<version>-x86_64-unknown-linux-gnu` from
  static.rust-lang.org under `lib/rustlib/x86_64-unknown-linux-gnu/lib`, and
  set `RUSTFLAGS=--sysroot ...`. For doctests, copy `rustdoc` from the
  matching `rustc-<version>` tarball into the sysroot's `bin/` and set
  `RUSTDOC`.
- Use zig (ziglang.org) as linker and C compiler through wrappers that run
  `zig cc -target x86_64-linux-gnu.2.28` and drop cc-rs's `--target=` flag;
  set `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`, `CC`, `CXX`, `AR`,
  `TMPDIR` and `ZIG_*_CACHE_DIR` to `scratch/`.
- CI's pinned 1.88.0 clippy and rustfmt install from their tarballs with
  `install.sh --prefix=scratch/...`; run clippy with `RUSTC` set to that
  rustc and without the sysroot flag.
- Python: python-build-standalone's `install_only` tarball.
- `full-run.sh` needs `c/moddable` as a real checkout at the gitlink:
  `git init` there and `git fetch --depth 1` the pinned commit.
