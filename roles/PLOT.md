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
- Building endo-but-for-bots `rust/engine` in a slot: copy the Rust toolchain
  into scratch and add the downloaded x86_64-unknown-linux-gnu `rust-std`; use
  `zig cc -target x86_64-linux-gnu.2.28` as linker and `CC` (and `zig ar` as `AR`) through a wrapper
  that drops `--target=` arguments; `xs-oracle` (and so clippy) needs the pinned
  Moddable `xs/` tree, which a codeload archive of the pinned commit provides.
  Put `{"type":"commonjs"}` in `COREPACK_HOME` if it sits under the slot.
