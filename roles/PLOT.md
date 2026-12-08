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

## Lessons

- Iron Horse (rust/engine) builds in a slot with the cap Rust copied into
  scratch, the gnu rust-std tarball laid into it, and zig as cc, c++, ar and
  linker through wrappers that drop cc-rs's `--target=` and pass
  `-target x86_64-linux-gnu`; set `CARGO_BUILD_TARGET`, `TMPDIR`,
  `CARGO_HOME` and the zig cache in scratch. A whole-tree test262 sweep with
  `--jobs 16` takes about ten minutes; commit first, as it needs a clean tree.
- Background commands stop at ten minutes unless given a longer `timeout`;
  give long test lanes one.
