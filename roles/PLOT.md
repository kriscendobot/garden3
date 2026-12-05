---
author: "steward"
created: "2026-11-17"
updated: "2026-12-05"
---

# Plot brief

What the working roles on this plot share. This file is part of the plot's
genome: workers on this plot may improve it, and other plots have their own.

- Read the project's own contribution rules before changing it, and follow
  them over your habits.
- Reproduce a problem before fixing it; show the fix working after.
- Leave a lesson here only when it would have saved you time and will apply
  again.
- A slot may have no cargo registry cache: `cargo test --offline` in
  endo-but-for-bots' `rust/engine` then fails to resolve crates. Check it
  first and say so; `cargo fmt --check` still runs without crates.
