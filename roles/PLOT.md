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

## Building Rust in a slot

The slot has rustc 1.91.1 with only the musl standard library, no C
toolchain, no Python, and `/tmp` is noexec. What worked for Iron Horse
(`rust/engine`), all in `scratch/`:

- `TMPDIR=scratch/tmp`.
- Download `rust-std-<version>-x86_64-unknown-linux-gnu.tar.xz` from
  static.rust-lang.org, copy the installed sysroot's
  `lib/rustlib/x86_64-unknown-linux-gnu` into `scratch/sysroot/lib/rustlib/`,
  add the downloaded `lib/` under it, link `scratch/sysroot/bin` to the real
  one, and build with `RUSTFLAGS=--sysroot=scratch/sysroot`. Under `--target`,
  RUSTFLAGS skips build scripts; use a `RUSTC_WRAPPER` that adds `--sysroot`.
- zig 0.14 (ziglang.org) as linker and C compiler: a `zcc` wrapper running
  `zig cc -target x86_64-linux-gnu.2.28`, dropping `--target=*` and
  `-Wl,--no-undefined-version` and rewriting `-u sym` to `-Wl,-u,sym`; set
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`, `CC`, `CXX` and `AR` (a
  `zig ar` wrapper) to them.
- CI's fmt and clippy pin (1.88.0): download `rustc`, `rust-std`, `clippy` and
  `rustfmt` tarballs and run each `install.sh --prefix=scratch/r188/tc`; use
  `RUSTFMT=` for `cargo fmt`, and `RUSTC=` with `cargo-clippy` first on PATH,
  in a separate `CARGO_TARGET_DIR`.
- XS oracle: extract only `*/xs/{sources,includes,platforms,tools}/*` from the
  codeload.github.com tarball of the pinned Moddable commit, and link
  `c/moddable/xs` to it (the gitlink stays clean).
- Python: python-build-standalone's `install_only` tarball.
- Coverage: the `llvm-tools` tarball, with `-C instrument-coverage` set
  through `CARGO_TARGET_<triple>_RUSTFLAGS` and `--target`.
- If `garden project add` fails with "dubious ownership", run its clone by
  hand with `--upload-pack="git -c safe.directory='*' upload-pack"`, then
  remove `origin` and check out `job/<id>/<generation>`.
- rustdoc is at /opt/garden/cap/rust/<version>/toolchain/bin/rustdoc but not on PATH: set `RUSTDOC` before doctests.
