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
- Iron Horse builds in a slot: if `garden project add` hits git's "dubious
  ownership", run `git config --file ~/.gitconfig --add safe.directory <bare repo>`
  from `/`; set a repository-local `user.name`/`user.email` before committing;
  integration tests in `ironhorse-vm/tests/` cannot see `cfg(test)` items, and
  `Interp::n_dispatched()` exists only under `cost-calibration`.
