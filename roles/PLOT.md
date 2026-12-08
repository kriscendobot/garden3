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
- Iron Horse (endo-but-for-bots `rust/engine`) builds in a slot like this:
  - Copy `/opt/garden/cap/rust/1.91.1/toolchain` into scratch and install the
    `rust-std-1.91.1-x86_64-unknown-linux-gnu` tarball into it.
  - Use zig 0.13 as `cc`, `c++`, `ar` and the linker, through a bash wrapper
    that drops `--target=*` and passes `-target x86_64-linux-gnu`.
  - Set `CARGO_BUILD_TARGET=x86_64-unknown-linux-gnu`, and keep `TMPDIR`,
    `CARGO_HOME` and the zig cache in scratch.
  - Get the XS oracle with a sparse, blobless, depth-1 fetch of `xs/` at the
    gitlink, made inside `c/moddable`.
  - Install Rust 1.88.0 from its dist tarball for clippy and fmt.
  - Run `git config --global` from `/`, not from the home, whose `.git` is
    not a repository.
  - The full gate set takes about 30 minutes on 32 cores.
