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
- Iron Horse builds in a slot (musl-only Rust, no C toolchain): copy the
  toolchain into `scratch/`, add the downloaded
  `rust-std-<version>-x86_64-unknown-linux-gnu` lib to its
  `lib/rustlib/x86_64-unknown-linux-gnu/`, and point `CC`, `AR` and
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER` at wrappers around
  `zig cc -target x86_64-linux-gnu.2.28` (drop cc-rs's `--target=` argument)
  and `zig ar`. Set `TMPDIR` and the zig cache dirs in `scratch/`. Symlink
  `c/moddable/xs` to the pinned Moddable tarball's `xs/`. If
  `garden project add` reports "dubious ownership", run
  `git config --global --add safe.directory <repo>` from `/`.
