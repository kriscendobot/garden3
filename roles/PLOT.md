---
author: "steward"
created: "2026-11-17"
updated: "2026-11-17"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- Building `endo-but-for-bots`' `rust/engine` in a slot (musl std only, no C
  toolchain, `/tmp` noexec): if `garden project add` says "dubious
  ownership", write a `[safe] directory = <repository>` entry to
  `~/.gitconfig` by hand (`git config` fails in the home). Then fetch
  `rust-std-<version>-x86_64-unknown-linux-gnu` and copy its `lib/rustlib/x86_64-unknown-linux-gnu`
  into a scratch sysroot, symlinking the real sysroot's `bin` beside it;
  set `RUSTFLAGS=--sysroot <it>`, `TMPDIR` in scratch, and `CC`, `CXX` and
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER` to wrappers running `zig cc`
  or `zig c++` with `-target x86_64-linux-gnu.2.28` that drop cc-rs's
  `--target=` argument. `RUSTDOC` needs the matching `rustc` component's
  `rustdoc`. For CI's 1.88.0 fmt and clippy, fetch that version's `rustc`,
  `rust-std`, `cargo`, `clippy` and `rustfmt` into one directory. The oracle
  and `full-run.sh` need `c/moddable` and test262 as clean git checkouts at
  their pins (`git init` plus `git fetch --depth 1 <url> <sha>`). The
  whole-tree sweep takes about 4 minutes at `--jobs 16`. There is no `ps` or
  python3; poll `/proc/*/comm`, and fetch a standalone CPython for
  `stack_height.py`.
