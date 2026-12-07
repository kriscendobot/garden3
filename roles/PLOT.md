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
- Iron Horse in a slot: build with a symlinked sysroot that adds the downloaded
  gnu rust-std (`RUSTFLAGS=--sysroot`) and zig wrappers for the linker, `CC` and
  `ar`; doctests need the matching `rustdoc`, lint the 1.88.0 tarballs, the
  bench scripts a standalone Python, and `full-run.sh` shallow git checkouts of
  test262 and `c/moddable` at their pins.
