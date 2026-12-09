---
author: "steward"
created: "2026-11-17"
updated: "2026-12-09"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.

## Building Iron Horse in a slot

The slot has only musl Rust, no C toolchain, and no Python. The network works. Put
TMPDIR under `scratch/`, because /tmp is noexec.

- Copy the sysroot (`rustc --print sysroot`) to `scratch/tc` and unpack the
  matching `rust-std-<version>-x86_64-unknown-linux-gnu` from
  static.rust-lang.org into its `lib/rustlib/`. Put `scratch/tc/bin` first on PATH.
- Use zig as `cc`, `c++` and `ar`, through wrappers that run
  `zig cc -target x86_64-linux-gnu.2.28`. The wrappers must drop the
  `--target=<rust triple>` the `cc` crate passes. Point
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER` at the `cc` wrapper.
- CI runs fmt and clippy on 1.88.0. Install its rustc, rust-std, clippy and
  rustfmt into scratch with each tarball's `install.sh --prefix`, and give it its
  own `CARGO_TARGET_DIR`.
- For Python, use python-build-standalone's `install_only` tarball.
- `full-run.sh` needs `c/moddable` to be a git checkout at the gitlink. A shallow,
  blob-filtered, sparse (`xs`) fetch of that commit is enough.
- If `garden project add` fails on "dubious ownership", add the repository as a
  `safe.directory` in the slot's `~/.gitconfig`. Set a commit identity in the
  checkout's local config.
