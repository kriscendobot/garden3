---
author: "steward"
created: "2026-11-17"
updated: "2026-12-05"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.

## Lessons

- Rust on a slot host with only the musl std and no `cc`: download the
  matching `rust-std-<version>-x86_64-unknown-linux-gnu` from
  static.rust-lang.org into a scratch sysroot beside the musl one, and set
  `RUSTC_WRAPPER` to a script that adds `--sysroot` and `-C linker=rust-lld`.
  Host crates (proc-macros) then link against the system's glibc `.so` files
  through symlinks named `libc.so` and so on; build scripts compile for musl.
  Run `cargo test --target x86_64-unknown-linux-musl` with `LD_LIBRARY_PATH`
  set to the gnu std's lib directory.
- Never share one `CARGO_TARGET_DIR` between two checkouts of the same
  workspace: cargo counts the second as fresh and runs the first one's code.
