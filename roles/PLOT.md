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

## Lessons

- Iron Horse (`endojs/endo-but-for-bots`, `rust/engine`) builds here with the 1.91.1 toolchain
  from `/opt/garden/cap/rust` copied into scratch plus the `rust-std` gnu tarball, zig 0.13 as
  cc, c++, ar and linker through wrappers that drop `--target=`, `CARGO_BUILD_TARGET` set to gnu,
  and `c/moddable` as a sparse `xs/` fetch at the gitlink. Give the oracle and the whole-tree sweep
  their own `CARGO_TARGET_DIR` so they run alongside the engine lanes; the whole tree takes
  about 6 minutes at `--jobs 24`.
