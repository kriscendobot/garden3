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
- Building `rust/engine` of endo-but-for-bots in a slot (no C toolchain, musl
  std only): put the gnu `rust-std` of the cap's rustc version and zig in
  `scratch/`. Make a sysroot of symlinks to `/opt/garden/cap/rust/<v>/toolchain`
  with the gnu `lib/` copied in, and pass it as `RUSTFLAGS=--sysroot=…` and
  `SYSROOT`. Use a `zig cc -target x86_64-linux-gnu.2.28` wrapper as linker
  and `CC`. Link the toolchain's `bin/rustdoc` onto `PATH`. Set `TMPDIR` in
  `scratch/`. Run `git config --global safe.directory '*'` from outside the
  home before `garden project add`. For the XS oracle and `full-run.sh`,
  `c/moddable` must be a git checkout at the gitlink: `git init` there and
  fetch the pin at depth 1. A whole-tree sweep takes about 4 minutes with
  `--jobs 16`.
