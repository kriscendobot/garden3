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

The slot has `cargo` 1.91.1 with only the musl standard library, no C
toolchain, no `rustdoc` and no Python, and `/tmp` is noexec. Iron Horse
builds with all of this in `scratch/`:

- The gnu standard library: unpack
  `static.rust-lang.org/dist/rust-std-1.91.1-x86_64-unknown-linux-gnu.tar.xz`
  into a sysroot of symlinks to `rustc --print sysroot`'s `lib/*`, and pass
  `RUSTFLAGS=--sysroot=<it>` (and `RUSTDOCFLAGS` the same). `rustdoc` comes
  from that release's `rustc` tarball, into `<sysroot>/bin`, as `RUSTDOC`.
- zig 0.13.0 as the linker and C compiler, `-target x86_64-linux-gnu.2.31`.
  The linker wrapper drops `-fuse-ld=lld`, `-B*` and `--target=*` and
  turns `-lgcc_s` into `-lunwind`; the `CC`/`CXX` wrappers drop `--target=*`.
- `TMPDIR`, `CARGO_HOME`, `CARGO_TARGET_DIR` and the zig caches in scratch.
- The XS oracle: a sparse (`/xs/`), depth-1 fetch of Moddable-OpenSource/moddable
  at the gitlink, with its `.git` inside `c/moddable`, so `full-run.sh`
  sees a clean submodule. git refuses the garden's repositories as dubious
  ownership until `~/.gitconfig` has `safe.directory`.
- CI's clippy and rustfmt are 1.88.0: install the `rustc`, `cargo`,
  `rust-std`, `clippy` and `rustfmt` tarballs into a prefix with their
  `install.sh`. For Python checks, port the script to Node in scratch.
