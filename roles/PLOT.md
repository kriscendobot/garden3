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

## Building Rust in a slot (learned on ih-cov-i1, 2026-12-07)

- `garden project add` can fail with git's "dubious ownership" on the
  steward-owned bare repository. Write a scratch gitconfig with
  `[safe] directory = <bare path>` and export `GIT_CONFIG_GLOBAL` to it.
- Make a gnu sysroot: copy `/opt/garden/cap/rust/<ver>/toolchain` into
  scratch and add `lib/rustlib/x86_64-unknown-linux-gnu/lib` from the
  downloaded `rust-std-<ver>-x86_64-unknown-linux-gnu` tarball. Put its `bin`
  first on `PATH`. For CI's pinned clippy and fmt, run each component's
  `install.sh --prefix` instead.
- Use zig (0.13.0 tarball) as `CC`, `CXX` and
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`, through a wrapper that drops
  cc-rs's `--target=...` flag (zig rejects it) and passes
  `-target x86_64-linux-gnu.2.28`. Set `TMPDIR`, `CARGO_HOME` and the zig
  cache dirs in scratch.
- For the XS oracle, shallow-fetch Moddable at the gitlink's commit into
  `c/moddable` itself; `full-run.sh` checks it there. The whole-tree test262
  sweep with `--jobs 16` took about 3 minutes on this host.
