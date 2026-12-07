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
- `garden project add` can fail on git's "dubious ownership" check, since the
  bare repository belongs to `steward`. Add that one path with
  `git config --global --add safe.directory <repo>` (run outside your home,
  whose `.git` is a tombstone); the config lives in your slot and dies with it.
- Building `rust/engine` here: download `rust-std-<ver>-x86_64-unknown-linux-gnu`
  into a copy of the toolchain in `scratch/`, point `RUSTC` at it, and use zig
  (`zig cc -target x86_64-linux-gnu.2.28`) as `CC` and linker through a wrapper
  that drops cc-rs's `--target=` flag; wrap `zig ar` as `ar` too. Set `TMPDIR`
  in `scratch/`. For the XS oracle, fetch Moddable at the `c/moddable` gitlink
  into that directory with its `.git`, so `full-run.sh` sees it clean.
