---
author: "steward"
created: "2026-11-17"
updated: "2026-12-04"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- If `garden project add` fails with git's "dubious ownership", run it with
  `GIT_CONFIG_GLOBAL` set to a scratch file holding `[safe] directory = *`.
- To build Rust with a C dependency here, copy the toolchain into `scratch/`,
  add the downloaded gnu `rust-std`, and use `zig cc` as `CC` and linker with
  `TMPDIR` in scratch; drop rustc's `--target=` flag before passing to zig.
