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
- Building `rust/engine` of endo-but-for-bots in a slot (as of 2026-12-03):
  the garden's Rust has only the musl std and there is no C compiler. Fetch
  the matching gnu `rust-std` into a scratch sysroot copy of the toolchain
  (with `rustdoc`), use `zig cc` as CC, linker and `ar` (strip cc-rs's
  `--target=`), and the pinned moddable source archive for `c/moddable`;
  `GIT_CONFIG_GLOBAL` with `safe.directory = *` gets `garden project add`
  past "dubious ownership".
