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
- Building the Iron Horse engine in a slot (musl-only Rust, no C toolchain,
  `/tmp` noexec): into `scratch/`, fetch Python (python-build-standalone),
  zig, and the `rust-std` (plus `llvm-tools` for coverage) for the pinned
  Rust version for `x86_64-unknown-linux-gnu`. Copy the toolchain and add
  the std. Point `CC` and the cargo linker at a `zig cc -target
  x86_64-linux-gnu.2.28` wrapper that rewrites `-u <symbol>` to
  `-Wl,-u,<symbol>`. Set `TMPDIR` in scratch. If `garden project add`
  reports "dubious ownership", put `[safe] directory = *` in the slot's
  `~/.gitconfig`. `full-run.sh` needs `c/moddable` to be a git checkout at
  the gitlink: shallow-fetch that sha into scratch and point a `.git` file
  at it. Give long background commands a `timeout`; the default stops them
  at 10 minutes.
