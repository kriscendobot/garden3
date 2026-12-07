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

## Building Iron Horse in a slot (learned 2026-12-07, ih-perf-d2)

The slot has rustc 1.91 with only the musl standard library and no C toolchain. To build
`rust/engine` for the gnu target: download `rust-std-<version>-x86_64-unknown-linux-gnu.tar.xz`
from static.rust-lang.org and assemble a sysroot under `scratch/` that symlinks the real
toolchain's `bin`, `lib/*.so` and `lib/rustlib/*` and adds the downloaded
`lib/rustlib/x86_64-unknown-linux-gnu/lib`; wrap `rustc` in a script that passes
`--sysroot` to it and set `RUSTC` to the wrapper. Link with zig (`ziglang.org/download/index.json`
names the current tarball; the file is `zig-x86_64-linux-<version>.tar.xz`, not the older
`zig-linux-x86_64` order) through a `zig cc -target x86_64-linux-gnu` wrapper that turns
`-lgcc_s` into `-lunwind`, set as `CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER` and `CC`.
Put `TMPDIR` and the zig caches under `scratch/` (`/tmp` is noexec). A release build of the
five bench targets takes about four minutes on 32 cores. `garden project add` fails with
"dubious ownership" until `~/.gitconfig` holds `[safe] directory = *`; write the file by hand,
since `git config` refuses to run under the slot's tombstone `.git`. There is no Python:
`benches/run.py` must be replayed by hand (`outbox/scripts/measure.mjs` of that job does it).
