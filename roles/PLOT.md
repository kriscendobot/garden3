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
- Rust in a slot (seen 2026-12-03): the garden toolchain ships std only for
  musl, there is no `cc` or `rustdoc`, and `/tmp` is `noexec`. To build the
  ironhorse workspace, verify and fetch the matching `rust-std` for
  `x86_64-unknown-linux-gnu` and pass it with `RUSTFLAGS=--sysroot=...`,
  use `zig cc` (dropping `--target=`) as `cc`, set `TMPDIR` under `scratch/`,
  and count doctest failures as environmental. The XS oracle needs `xs/` from
  moddable at the submodule pin in `c/moddable`.
