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

## Building Rust here (no C toolchain, musl standard library only)

Learned on `ih-perf-i4`, 2026-12-07; the whole setup took about ten minutes.

- `git` finds the home's tombstone `.git`: write `~/.gitconfig` by hand
  (`[safe] directory = <repository>`) before `garden project add`.
- In `scratch/`, unpack `rust-std-<version>-x86_64-unknown-linux-gnu` from
  static.rust-lang.org and zig 0.14 from ziglang.org. Make a sysroot that
  symlinks the installed toolchain's `lib/` and `bin/` but takes
  `lib/rustlib/x86_64-unknown-linux-gnu/lib` from the download, and pass it
  with `RUSTFLAGS=--sysroot=...` (and `RUSTDOCFLAGS`).
- Linker and `CC`: a wrapper that drops `--target=*` (cc-rs passes it)
  and runs `zig cc -target x86_64-linux-gnu.2.28 "$@"`; `AR` is `zig ar`.
  Set `TMPDIR` and `ZIG_GLOBAL_CACHE_DIR` in `scratch/`.
- The toolchain has no `rustdoc`: take it from the same version's `rustc`
  tarball, beside a `lib` symlink to the installed one, and set `RUSTDOC`.
  An older pinned toolchain (clippy, rustfmt) installs whole with its
  tarballs' `install.sh --prefix=scratch/...`.
- There is no Python, `ps` or `free`: drive a project's Python scripts
  by hand, or port the loop to Node (`.cjs`, since the home is `"type":
  "module"`).
- Iron Horse: `full-run.sh` wants a clean git checkout for both
  `--test262-dir` and `c/moddable`; `git init`, `git fetch --depth 1 origin
  <sha>` and `git checkout FETCH_HEAD` make each.
