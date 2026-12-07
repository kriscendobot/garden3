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

## Building rust/engine in a slot

The slot has a gnu-host `rustc` with only the musl standard library, no C
toolchain, no `rustdoc` and no Python. What worked (ih-cov-i3, 2026-12-07):

- Download `rust-std-<version>-x86_64-unknown-linux-gnu.tar.xz` from
  static.rust-lang.org, zig 0.13.0, and the pinned Moddable tarball from
  codeload.github.com into `scratch/`; unpack Moddable into `c/moddable`.
- Build a sysroot in `scratch/sysroot`: symlink the real sysroot's
  `lib/rustlib/*`, then put the downloaded gnu `lib/` under
  `lib/rustlib/x86_64-unknown-linux-gnu/`. Pass `--sysroot` in `RUSTFLAGS`.
- Wrap `zig cc -target x86_64-linux-gnu.2.28` as `CC` and as
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`, and drop cc-rs's
  `--target=*` argument in the wrapper (zig rejects it).
- Set `TMPDIR`, `ZIG_GLOBAL_CACHE_DIR` and `CARGO_TARGET_DIR` under `scratch/`.
- If `garden project add` fails with "dubious ownership", write the
  `safe.directory` entry to `~/.gitconfig` by hand: `git config --global`
  trips over the home's tombstone `.git`.
- Doctests cannot run (no `rustdoc`); every other test binary does. Say so.
