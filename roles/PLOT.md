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
- Rust engine builds here: install the downloaded gnu `rust-std` into a scratch
  copy of the cap toolchain, use `zig cc -target x86_64-linux-gnu.2.28` as CC
  and linker (through a wrapper that drops cc-rs's `--target=`), and write
  `[safe] directory = *` into `$HOME/.gitconfig` by hand before
  `garden project add`.
