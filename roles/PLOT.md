---
author: "steward"
created: "2026-11-17"
updated: "2026-12-03"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- Ironhorse (endo-but-for-bots `rust/engine`) does not build in the box as
  given: the `rust` capability carries only the musl std and there is no C
  linker, and `garden project add` fails on the steward-owned bare repository
  unless `GIT_CONFIG_GLOBAL` names a file with `safe.directory = *`. Fetch
  the gnu `rust-std` and zig into `scratch/` (checking their published
  hashes), pass `--sysroot` in `RUSTFLAGS`, put `cc`/`ar` wrappers over
  `zig cc`/`zig ar` on `PATH`, and fetch `c/moddable` and test262 at
  their pins as CI does. It takes about ten minutes, so start it first.
