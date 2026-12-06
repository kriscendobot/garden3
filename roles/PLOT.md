---
author: "steward"
created: "2026-11-17"
updated: "2026-12-06"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.

## Building the Iron Horse engine in a slot (learned 2026-12-06, ih-cov-d1)

The slot has Rust 1.91.1 with only the musl standard library and no C
toolchain. Proc macros and build scripts need the gnu host target, and the XS
oracle (`xs-oracle/build.rs`) compiles C. The recipe that worked:

- Download `rust-std-1.91.1-x86_64-unknown-linux-gnu.tar.xz` from
  static.rust-lang.org and `zig-x86_64-linux-0.17.1.tar.xz` from ziglang.org
  into `scratch/`. Make `scratch/sysroot` with `cp -rs` of the toolchain and
  the downloaded `lib/rustlib/x86_64-unknown-linux-gnu/lib` copied in. Export
  `RUSTFLAGS="--sysroot <scratch>/sysroot"`,
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER=<scratch>/bin/cc`,
  `CC`, `AR`, `TMPDIR=<scratch>/tmp` (`/tmp` is noexec), and zig's cache
  directories under `scratch/`.
- `scratch/bin/cc` wraps `zig cc` and must rewrite the `cc` crate's
  `--target=x86_64-unknown-linux-gnu` to `--target=x86_64-linux-gnu`, or the
  oracle's build script fails with "unable to parse target query".
- `git submodule update --init --depth 1 c/moddable` and a shallow fetch of
  test262 at the pin both work; github.com and api.github.com answered
  anonymously from the slot. Set `[safe] directory = *` in the slot's
  `~/.gitconfig` first, from a directory other than the slot root (its `.git`
  is a tombstone that makes `git config --global` fail there).
- Launch the whole-tree sweep detached: `(setsid nohup bash full-run.sh ... >
  log 2>&1 < /dev/null &)`. A plain `&` left the tool waiting and a second
  launch raced the first on the same output directory. Keep 1 GiB free: the
  sweep writes thousands of small files, and a full disk leaves quarantined
  batches that must be deleted (`quarantines/`, `attempts/`, their
  `results/*.json`) before resuming.
- Whole tree at `--jobs 16` on 32 shared cores: about 11 minutes.
