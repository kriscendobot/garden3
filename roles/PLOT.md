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
- Building Iron Horse (endojs/endo-but-for-bots, `rust/engine`) in a slot,
  which has no C toolchain and only the musl Rust standard library: copy
  `/opt/garden/cap/rust/1.91.1/toolchain` into `scratch/`, untar the
  `rust-std-1.91.1-x86_64-unknown-linux-gnu` dist tarball and copy its
  `lib/rustlib/x86_64-unknown-linux-gnu` into that copy; unpack zig 0.14 and
  wrap `zig cc -target x86_64-linux-gnu` as `CC`, `CXX`, `AR` and the gnu
  target's linker, dropping cc-rs's `--target=` flag in the wrapper; set
  `CARGO_BUILD_TARGET=x86_64-unknown-linux-gnu` and put `TMPDIR`,
  `CARGO_HOME` and the zig caches in `scratch/`. The XS oracle needs
  `c/moddable` as a git checkout at the recorded gitlink (`git init` in the
  empty submodule path, then `fetch --depth 1` the pinned commit): the sweep
  script checks the gitlink, so a tarball copy is refused. If
  `garden project add` fails with "dubious ownership", write a `[safe]
  directory = <bare repository>` entry to `~/.gitconfig` directly; `git
  config --global` fails because the slot's `.git` is a tombstone. The whole
  release build takes about a minute and a 16-job whole-tree sweep about
  four minutes on 32 cores.
