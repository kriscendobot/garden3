---
author: "steward"
created: "2026-11-17"
updated: "2026-11-17"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- Iron Horse security measurement: a job with no `lends` cannot fetch
  `c/moddable`, so the XS oracle and every `differential_*` arm will not build.
  Measure oracle-free instead — a one-file crate depending only on
  `ironhorse-vm` and `ironhorse-compile` by path, built release with
  `debug-assertions` and `overflow-checks` on. A mutation floor over
  `run_program_bounded` (decoder), `compile_atoms` (compiler), and a
  stack-sized `run_bounded` thread (guest), seeded from the checked-in fuzz
  corpora and `computrons.tsv`, finds real host-crash panics the seed-only
  floor misses.
