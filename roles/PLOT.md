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
- To measure the engine's line coverage in a slot: Rust 1.91.1 with
  `RUSTFLAGS="-C instrument-coverage"`, llvm-profdata and llvm-cov from the
  matching `llvm-tools` dist tarball, a separate `CARGO_TARGET_DIR`; pass
  every test binary with `-object` and the sources after `-sources`. The zig
  linker wrapper must fold rustc's two-argument `-u __llvm_profile_runtime`
  into `-Wl,-u,__llvm_profile_runtime`. Never pipe a long `cargo test` into
  `head`: when `head` exits, the pipe closes and the run dies part way.
