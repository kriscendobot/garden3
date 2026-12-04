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

## Building rust/engine in a slot

The slot has only the musl Rust standard library and no C toolchain.
Copy the toolchain (`$(rustc --print sysroot)`) into `scratch/`, add the
matching `rust-std-<version>-x86_64-unknown-linux-gnu` from
static.rust-lang.org, and put zig 0.13 in `scratch/` as `CC`, `CXX`, `AR`
and `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER` through small wrapper
scripts (`zig cc -target x86_64-linux-gnu.2.28`). Set `TMPDIR` in scratch,
since `/tmp` is noexec. For the XS oracle, unpack the Moddable tarball at
the `c/moddable` gitlink into `c/moddable`. For `yarn`, set
`COREPACK_HOME` outside the slot: the slot's own `package.json` makes Node
load corepack's `yarn.js` as ESM. That build reproduced llm's stack-height
baseline byte for byte.
