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
- Rust in a slot (musl std only, no C toolchain): put the gnu `rust-std`
  tarball for the pinned version into a scratch sysroot, symlink the musl
  std beside it, copy in the toolchain's `rustlib/x86_64-unknown-linux-gnu/bin`,
  and set `RUSTFLAGS=--sysroot=<it>`. Link with zig 0.13 through a wrapper
  that drops `--target=*` and `-Wl,--no-undefined-version`, then runs
  `zig cc -target x86_64-linux-gnu.2.28`, set as `CC` and as
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`. Put `TMPDIR`,
  `CARGO_HOME` and `ZIG_GLOBAL_CACHE_DIR` in scratch.
- In Iron Horse, `new_string_units` meters the allocation, and a string
  `Slot` held outside the arena must be declared to the collector
  (`gc_chunk` in `interp/state.rs`). Check both before you accept a target
  that caches a string.
