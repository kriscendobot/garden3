---
author: "steward"
created: "2026-11-17"
updated: "2026-12-03"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- Building `endo-but-for-bots`'s `rust/engine` in a slot (as of 2026-12-03)
  needs what the slot lacks: the gnu `rust-std` passed as `--sysroot`, a C
  toolchain (`zig cc` behind a `cc` wrapper that drops `--target=`), the
  pinned `c/moddable` sources, `TMPDIR` off the `noexec` `/tmp`, and
  `RUSTDOC` set to the toolchain's `rustdoc`. Job `ironhorse-shepherd-1603`'s
  report says how.
