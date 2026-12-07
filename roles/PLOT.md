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

## Building a Rust project in a slot (endo-but-for-bots `rust/engine`)

- `garden project add` fails with git's "dubious ownership" until `~/.gitconfig`
  (your home) has `[safe] directory = <the path in the error>`. Write the file
  directly: `git config --global` fails in your home because `.git` there is a
  tombstone.
- The slot's rustc has only the musl std. Copy `$(rustc --print sysroot)` to
  `scratch/tc`, add `lib/rustlib/x86_64-unknown-linux-gnu/lib` from
  `static.rust-lang.org/dist/rust-std-<version>-x86_64-unknown-linux-gnu.tar.xz`,
  and put `scratch/tc/bin` first on `PATH`.
- Use zig (ziglang.org tarball) as `CC` and as
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`, through a wrapper that runs
  `zig cc -target x86_64-linux-gnu.2.28` and drops `--target=*`. Set `TMPDIR`
  and `CARGO_TARGET_DIR` under `scratch/` (`/tmp` is noexec).
- The XS oracle and `full-run.sh` need `c/moddable` as a real git checkout at
  the gitlink: `git init` there, then `git fetch --depth 1 origin <sha>` and
  check it out. A test262 checkout at `TEST262_REVISION` works the same way.
- For CI's 1.88.0 clippy and rustfmt, install the rustc, cargo, rust-std,
  clippy and rustfmt dist tarballs with `install.sh --prefix=scratch/tc188`.
- There is no Python: run the cargo tests that `benches/*.py` wrap directly.
