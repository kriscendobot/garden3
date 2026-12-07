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
- Building rust/engine in a slot: copy /opt/garden/cap/rust into scratch, lay
  in the gnu rust-std from static.rust-lang.org, use zig cc (wrapper dropping
  `--target=`) as CC, CXX, AR and linker with `CARGO_BUILD_TARGET` set, and
  TMPDIR in scratch; write `[safe] directory = *` to ~/.gitconfig before
  `garden project add`. Name node helpers `.cjs`: the home is `type: module`.
