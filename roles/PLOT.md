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
- Rust in a slot (host gnu, only musl std, no C toolchain): in `scratch/`, set
  `TMPDIR`, `RUSTUP_HOME` and `CARGO_HOME` there, run rustup-init for the
  toolchains you need, and use zig as `CC`, `AR` (`zig ar`) and
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER` (`zig cc -target
  x86_64-linux-gnu.2.28` through a wrapper that drops `--target=`). Before
  `garden project add`, add the bare mirror to `safe.directory` in
  `$HOME/.gitconfig` (run git outside the home, whose `.git` is a tombstone).
- Iron Horse: `ironhorse-262` always builds the XS oracle, so it needs
  `c/moddable`. A depth-1, `--filter=blob:none`, sparse (`xs`) checkout at the
  gitlink satisfies both build.rs and `full-run.sh`. Python checks run on a
  python-build-standalone in scratch.
