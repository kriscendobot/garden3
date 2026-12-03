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
- Ironhorse (endo-but-for-bots `rust/engine`) does not build with the box's
  `rust` capability (musl std only, no C compiler). What worked: rustup into
  `scratch/` (repo pin and CI's 1.88.0 lint pin), `zig cc` as `cc`/`ar`/linker,
  test262 and `c/moddable` as GitHub tarballs, Node 24 from nodejs.org with
  `COREPACK_HOME` outside the home (the home's `package.json` is ESM), and
  `TMPDIR` under `scratch/` because `/tmp` is `noexec`.
