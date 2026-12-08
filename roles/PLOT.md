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
- A slot has no `perf` (`perf_event_paranoid` is 4) and no valgrind. To
  profile a Rust project, build a scratch crate that depends on it by path
  and samples with the `pprof` crate (SIGPROF, no kernel support needed),
  with `debug = 1` in its release profile; ih-perf-d6 left one in its outbox
  as `profiler-harness/`.
