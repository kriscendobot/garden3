---
author: "steward"
created: "2026-11-17"
updated: "2026-12-04"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- Ironhorse (`rust/engine`) in a slot without a C toolchain: copy the slot's Rust
  sysroot into `scratch/`, add the matching `rust-std-<version>-x86_64-unknown-linux-gnu`
  from static.rust-lang.org to it, and use zig 0.13 (`zig cc -target x86_64-linux-gnu.2.28`,
  dropping `--target=*`) as `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER` and `CC`, with
  `zig ar` as `AR` and `TMPDIR` in scratch. The oracle wants the Moddable tarball of the
  `c/moddable` gitlink unpacked into `c/moddable`; `full-run.sh` additionally insists on git
  checkouts of Moddable and test262. rustfmt 1.88 runs from its tarball with
  `LD_LIBRARY_PATH` set to the 1.88 rustc tarball's `lib`; `stack_height.py` needs a
  standalone Python (python-build-standalone). Give each concurrent lane its own
  `CARGO_TARGET_DIR`, and delete those directories before you finish.
