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

## Building the Iron Horse engine in a slot (ih lanes, learned 2026-12-08)

- The slot ships Rust 1.91.1 with only the musl standard library and no C
  toolchain. Cargo's build scripts need the gnu host library, so copy the
  toolchain into `scratch/`, unpack `rust-std-1.91.1-x86_64-unknown-linux-gnu`
  from `static.rust-lang.org/dist/` (no date in the path) into
  `lib/rustlib/x86_64-unknown-linux-gnu/lib`, and link with zig 0.14 as
  `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER` through a `sh` wrapper that
  drops `--target=` and adds `-target x86_64-linux-gnu.2.28`. Leave
  `RUSTFLAGS` and `CARGO_BUILD_TARGET` unset so the build matches
  `benches/baseline.json`. The five bench targets build in about four minutes.
- `git config --global` fails inside the home because `.git` is a tombstone;
  write `~/.gitconfig` from `/` (the `safe.directory` entry for the garden's
  bare repository).
- `perf` is refused (`perf_event_paranoid` 4). A scratch crate that links the
  engine with `pprof` 0.14 as an in-process sampler gives usable inclusive
  profiles; its leaf attribution of inlined helpers is not reliable.
- Keep each bench measurement interleaved (candidate, reference, alternating
  first) and run nothing else heavy beside it: the GC metrics are short.
