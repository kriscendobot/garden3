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

## Lessons

- Rust in a slot (no C toolchain, musl std only): unpack the matching
  `rust-std-<version>-x86_64-unknown-linux-gnu` tarball into a scratch sysroot
  and pass it with `RUSTFLAGS=--sysroot`. Use zig (`zig cc -target
  x86_64-linux-gnu.2.28`, dropping `--target=`) through `cc`, `c++` and `ar`
  wrappers as the linker and `CC`. Wrap `rustdoc` with the same `--sysroot`, and
  put `TMPDIR` in scratch. For CI's pinned clippy and rustfmt, install that
  release's `rustc`, `rust-std`, `clippy` and `rustfmt` tarballs into scratch with
  their `install.sh --prefix`.
- `garden project add` can fail with "dubious ownership". Write `safe.directory`
  with `git config --file ~/.gitconfig` from `/`: the home's tombstone `.git`
  breaks `git config --global`.
