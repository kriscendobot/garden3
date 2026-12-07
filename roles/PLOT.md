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
- Rust in a slot with only the musl std: copy the toolchain into `scratch/`, install
  the gnu `rust-std` tarball from static.rust-lang.org into it, and use zig's
  `zig cc -target x86_64-linux-gnu.2.28` as `CC` and as the cargo linker, with
  `TMPDIR` in `scratch/`. Shallow-fetch pinned third-party sources (Moddable,
  test262) at their SHAs when a script checks their git identity.
