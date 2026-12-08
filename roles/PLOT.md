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
- Iron Horse (rust/engine) builds in a slot: copy
  /opt/garden/cap/rust/1.91.1/toolchain into scratch, add the
  x86_64-unknown-linux-gnu rust-std from static.rust-lang.org, and set
  `CARGO_BUILD_TARGET=x86_64-unknown-linux-gnu` with zig 0.13 as linker, `CC`
  and `AR` through a wrapper that drops `--target=` and passes `-target
  x86_64-linux-gnu`. Keep TMPDIR, CARGO_HOME and the zig cache in scratch. A
  sparse, blobless fetch of `xs/` into c/moddable at the gitlink feeds the
  oracle. Commit as `<job id> (builder) <noreply@anthropic.com>`, set in the
  checkout.
