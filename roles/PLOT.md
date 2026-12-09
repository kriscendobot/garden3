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

## Building the Iron Horse engine in a slot (ih-cov-d8, 2026-12-09)

- Copy `/opt/garden/cap/rust/1.91.1/toolchain` into `scratch/`, lay the `rust-std` gnu
  tarball's `lib/rustlib/x86_64-unknown-linux-gnu` beside the musl one, and set
  `CARGO_BUILD_TARGET=x86_64-unknown-linux-gnu`. Fetch zig 0.14 into `scratch/` and wrap it
  as `cc`, `c++` and `ar`; the `cc` wrapper drops `--target=*`, passes
  `-target x86_64-linux-gnu`, and folds a separate `-u SYMBOL` pair into `-Wl,-u,SYMBOL`,
  or `-C instrument-coverage` builds fail to link. Put `TMPDIR`, `CARGO_HOME`, the zig cache
  and `CARGO_TARGET_DIR` under `scratch/`.
- `garden project add` fails on "dubious ownership" until `~/.gitconfig` allows the bare
  repository; `git config --global` refuses to run in the home root (the `.git` tombstone),
  so write the file with `printf '[safe]\n\tdirectory = *\n' > ~/.gitconfig`.
- `full-run.sh` needs `c/moddable` checked out at the gitlink: a sparse, blobless,
  depth-1 fetch of `xs/` is enough. A release `endot-ih` builds in about 45 s on 32 cores;
  the whole-tree gate takes 5 minutes at `--jobs 24`.
- Line coverage: fetch the `llvm-tools` tarball for the same Rust version and run
  `llvm-profdata merge` and `llvm-cov report --sources <file>` over every test executable
  under `target/.../debug/deps` as `-object`.
