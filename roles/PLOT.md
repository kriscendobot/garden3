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

## Building Rust for x86_64-unknown-linux-gnu

Verified on a throwaway crate, not yet on ironhorse-vm (2026-12-09). The slot
has rustc and cargo 1.91.1 at `/opt/garden/cap/rust/1.91.1/toolchain`, a
read-only sysroot with only the musl rust-std, no `cc` or `ld`, and `/tmp`
mounted noexec. `rustdoc` is in the toolchain's `bin/` but not on PATH.
Put everything under `scratch/` (here `S=$PWD/scratch`) and keep
`TMPDIR=$S/tmp`, or build scripts fail to run.

1. Download and check (`sha256sum -c`; zig's sum is in
   `https://ziglang.org/download/index.json`):
   `https://static.rust-lang.org/dist/rust-std-1.91.1-x86_64-unknown-linux-gnu.tar.xz`
   (and `.sha256`), `https://ziglang.org/download/0.17.1/zig-x86_64-linux-0.17.1.tar.xz`.
   Unpack zig into `$S`.
2. Sysroot: in `$S/sysroot/lib/rustlib/`, symlink `etc` and
   `x86_64-unknown-linux-musl` from the installed sysroot, and make
   `x86_64-unknown-linux-gnu/` with `bin` symlinked from the installed one
   and `lib` moved from the tarball's
   `rust-std-x86_64-unknown-linux-gnu/lib/rustlib/x86_64-unknown-linux-gnu/lib`.
3. `$S/bin/zig-cc` (copy it to `zig-c++` with `zig" c++`; `zig-ar` is
   `exec .../zig ar "$@"`), `chmod +x`:

   ```sh
   #!/bin/sh
   here=$(cd "$(dirname "$0")/.." && pwd)
   export ZIG_GLOBAL_CACHE_DIR="${ZIG_GLOBAL_CACHE_DIR:-$here/zig-cache}"
   export ZIG_LOCAL_CACHE_DIR="${ZIG_LOCAL_CACHE_DIR:-$here/zig-cache}"
   for a in "$@"; do
     shift
     case "$a" in
       -fuse-ld=lld|-Wl,-fuse-ld=lld) continue ;;
       -B*gcc-ld) continue ;;
       --target=*) continue ;;
     esac
     set -- "$@" "$a"
   done
   exec "$here/zig-x86_64-linux-0.17.1/zig" cc -target x86_64-linux-gnu "$@"
   ```

4. `export TMPDIR=$S/tmp CARGO_HOME=$S/cargo-home`, and in
   `$S/cargo-home/config.toml` (absolute paths; `$S` is not expanded there):

   ```toml
   [build]
   rustflags = ["--sysroot", "$S/sysroot"]
   rustdocflags = ["--sysroot", "$S/sysroot"]
   rustdoc = "/opt/garden/cap/rust/1.91.1/toolchain/bin/rustdoc"

   [target.x86_64-unknown-linux-gnu]
   linker = "$S/bin/zig-cc"

   [env]
   CC_x86_64_unknown_linux_gnu = "$S/bin/zig-cc"
   CXX_x86_64_unknown_linux_gnu = "$S/bin/zig-c++"
   AR_x86_64_unknown_linux_gnu = "$S/bin/zig-ar"
   ```

   Then `cargo test` builds and links proc-macros, build scripts (with
   `cc` compiling C) and test binaries against glibc, and runs doctests.
