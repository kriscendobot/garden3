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
- Building `rust/engine` in a slot: if `garden project add` fails with
  "dubious ownership", put `[safe] directory = *` in `~/.gitconfig`. Put the
  gnu `rust-std` for the slot's rustc in scratch as `RUSTFLAGS=--sysroot=...`,
  use a `zig cc -target x86_64-linux-gnu.2.28` wrapper as `CC` and as the
  linker, and set `TMPDIR` to scratch. Fetch the Moddable pin with
  `git init --separate-git-dir=scratch/moddable.git c/moddable` so
  `full-run.sh` sees a clean submodule. There is no `rustdoc` or Python.
