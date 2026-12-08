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
- Profiling Iron Horse in a slot: `perf_event_paranoid` is 4 here, so `perf` and
  `samply` cannot sample. A scratch crate with a path dependency on `ironhorse-vm` and
  the `pprof` crate (SIGPROF sampling, no `perf_event`) works; it segfaults in its own
  unwinder about one run in five, so rerun rather than debug. Build it with
  `[profile.release] debug = 1` for inlined frame names (ih-perf-d8, 2026-12-08).
