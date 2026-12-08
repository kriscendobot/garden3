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
- Rust in a slot (musl standard library only, no C toolchain, `/tmp` noexec):
  copy `/opt/garden/cap/rust/<version>/toolchain` into `scratch/`, add the
  downloaded `rust-std-<version>-x86_64-unknown-linux-gnu` lib directory, and
  use zig as `CC`, `AR` and the linker through a wrapper that drops
  `-Wl,-znostart-stop-gc` and `--target=`. Set `TMPDIR` in scratch. If
  `garden project add` fails on git's "dubious ownership", put
  `[safe] directory = *` in `~/.gitconfig`. A submodule a script checks
  (`c/moddable`) can be a `git init --separate-git-dir` in scratch plus a
  depth-1 fetch of its gitlink commit.
