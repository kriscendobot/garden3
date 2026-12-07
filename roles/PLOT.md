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
- Building `endo-but-for-bots`'s Rust engine in a slot (musl-only std, no C toolchain): copy
  `/opt/garden/cap/rust/1.91.1/toolchain` into scratch and add the rust-std 1.91.1
  `x86_64-unknown-linux-gnu` dist tarball's `lib/`. Use zig 0.14.1 as linker, `CC` and `AR`
  through wrappers; the `cc` wrapper drops `--target=*` and passes `-target x86_64-linux-gnu`
  (no glibc suffix). Keep `TMPDIR` and `CARGO_HOME` in scratch. Install CI's 1.88.0 clippy
  and rustfmt from dist tarballs with `install.sh --prefix`. For the XS oracle, copy `xs/`
  from the pinned Moddable commit's GitHub tarball into `c/moddable` (a symlink breaks
  `git status`), and empty it again before you finish. The slot has no Python.
