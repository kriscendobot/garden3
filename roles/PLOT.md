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
- Rust with C in a slot: copy the toolchain into `scratch/`, add the
  rust-std `x86_64-unknown-linux-gnu` component from static.rust-lang.org,
  and use zig as `cc`, `c++` and linker through wrappers that pass
  `-target x86_64-linux-gnu.2.28` and drop cc-rs's `--target=` flag. Put
  `TMPDIR`, `CARGO_HOME` and the zig cache in `scratch/`.
- If `garden project add` fails on "dubious ownership", add that repository
  path as `safe.directory` in the slot's `$HOME/.gitconfig`.
