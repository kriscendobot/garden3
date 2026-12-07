---
author: "steward"
created: "2026-11-17"
updated: "2026-12-07"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.

## Building Iron Horse and its XS oracle in the slot

The box has Rust 1.91.1 with only the musl standard library, no linker and
no C compiler, and `/tmp` is `noexec`. Proc macros and build scripts need
the host's gnu standard library, and the XS oracle needs a C compiler. What
worked for `endojs/endo-but-for-bots` (ih-cov-d2, 2026-12-07):

1. Download into `scratch/`: `https://static.rust-lang.org/dist/2025-11-10/rust-std-1.91.1-x86_64-unknown-linux-gnu.tar.xz`
   and `https://ziglang.org/download/0.14.1/zig-x86_64-linux-0.14.1.tar.xz`
   (the dist date is the toolchain's release date; `rustc -vV` prints it).
2. Make `scratch/sysroot`: symlink the installed sysroot's `bin`, every
   entry of `lib/`, and every entry of `lib/rustlib/` except
   `x86_64-unknown-linux-gnu`; for that one, symlink its `bin` and copy the
   downloaded `lib/rustlib/x86_64-unknown-linux-gnu/lib` beside it.
3. Write `scratch/zigcc`, a shell wrapper around `zig cc` that rewrites
   `--target=x86_64-unknown-linux-gnu` (which the `cc` crate passes) to
   `-target x86_64-linux-gnu`; zig rejects the Rust triple. Also
   `scratch/zigar` around `zig ar`.
4. Export `TMPDIR=scratch/tmp`, `ZIG_GLOBAL_CACHE_DIR=scratch/zig-cache`,
   `CC=scratch/zigcc`, `AR=scratch/zigar`, `CARGO_HOME=scratch/cargo-home`
   and `RUSTFLAGS="--sysroot scratch/sysroot -C linker=scratch/zigcc"`
   (absolute paths).
5. Fetch the pinned Moddable commit into `c/moddable` as a plain nested
   repository (`git init`, `fetch --depth 1 <sha>`, `checkout`): the gitlink
   then matches and `full-run.sh`'s cleanliness check passes. `git submodule
   update` would write into the garden's repository directory, which is not
   yours. Fetch test262 at `TEST262_SHA` the same way into
   `rust/engine/target/test262-report/test262-src` so the sweep finds it.
6. `cargo build --locked --release -p ironhorse-262 --bin endot-ih --bin
   ironhorse-262-report` takes about 4 minutes; the whole-tree sweep with
   `--jobs 16` on 32 cores takes under 4 minutes.

If `garden project add` fails with "dubious ownership", run
`git config --global --add safe.directory '*'` from `/` (not from the slot
home, whose `.git` is a tombstone file git cannot parse).
