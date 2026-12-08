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
- Building `rust/engine` in a slot takes about ten minutes to set up.
  Copy `/opt/garden/cap/rust/1.91.1/toolchain` into scratch and install the
  downloaded `rust-std-1.91.1-x86_64-unknown-linux-gnu` into it.
  Use zig as `cc`, `c++`, `ar` and linker through a bash wrapper that drops
  `--target=*` and passes `-target x86_64-linux-gnu`.
  Set `CARGO_BUILD_TARGET=x86_64-unknown-linux-gnu`, and keep `TMPDIR`,
  `CARGO_HOME` and the zig cache in scratch.
  Take clippy and fmt from the Rust 1.88.0 dist tarball, as CI pins them.
  `xs-oracle`, which `clippy --workspace` also builds, needs `c/moddable`: in
  that directory, `git init`, then fetch the gitlink commit with
  `--depth 1 --filter=blob:none` and a sparse `xs/` checkout (ih-sec-i12).
