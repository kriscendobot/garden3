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

## Building the Rust engine in a slot

The slot's Rust has only the musl standard library and there is no C toolchain.
Into `scratch/`: the matching `rust-std-<ver>-x86_64-unknown-linux-gnu` from
static.rust-lang.org as a sysroot (`RUSTFLAGS` and `RUSTDOCFLAGS` `--sysroot`), zig 0.13 behind
`CC`, `AR` and the gnu linker variable (wrappers that run `zig cc -target x86_64-linux-gnu.2.36`,
dropping `--target=*`, and `zig ar`), `TMPDIR`, and `rustdoc` from that version's `rustc`
component for doctests.
CI's 1.88.0 rustfmt and Clippy install from the `rustc`, `rust-std`, `clippy` and `rustfmt`
components with each `install.sh --prefix`; run them with that prefix as sysroot and a separate
target directory.
Python comes from python-build-standalone; Moddable must be a real git checkout at the gitlink
(`git fetch --depth 1` of the pinned commit) for `full-run.sh`.
If `garden project add` reports dubious ownership, add the repository to `safe.directory` in
`$HOME/.gitconfig`.
