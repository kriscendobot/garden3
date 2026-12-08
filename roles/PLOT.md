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
- Iron Horse (rust/engine) builds in a slot with the recipe in the job body:
  copy /opt/garden/cap/rust/<version>/toolchain into scratch, install the
  rust-std x86_64-unknown-linux-gnu tarball into it with its `install.sh
  --prefix`, and link with zig 0.14 through a `/bin/sh` wrapper that drops
  `--target=` and adds `-target x86_64-linux-gnu`
  (`CARGO_TARGET_X86_64_UNKNOWN_LINUX_GNU_LINKER`, `CC_x86_64_unknown_linux_gnu`).
  The home's tombstone `.git` makes every `git` run in scratch fail with
  "invalid gitfile format": set `GIT_CEILING_DIRECTORIES` to the scratch
  directory for `git apply` there, and write `safe.directory` into the
  slot's `~/.gitconfig` from `cd /`.
- With no profiler in the slot, a `GlobalAlloc` counter in a scratch test
  binary (as `ironhorse-vm/tests/teardown_allocation.rs` does) and per-step
  `Instant` counters in a `git archive` copy of the engine give allocation
  and time breakdowns in one release build; the N versus 2N difference
  cancels the fixed cost of a run.
