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
- If `garden project add` fails with git's "dubious ownership", add a
  `safe.directory` entry for the repository to `~/.gitconfig` (your slot's
  home). Run it from outside the slot, which is not a git checkout.
- The box's Rust has only the musl standard library and no C toolchain:
  build with `--target x86_64-unknown-linux-musl` and
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_MUSL_LINKER=rust-lld`. Crates whose
  dependencies have build scripts (ironhorse-vm and up) and the XS oracle
  (no `c/moddable`) do not build here; say so instead of claiming CI parity.
