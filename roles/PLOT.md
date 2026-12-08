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

## Lessons

- If `garden project add` fails on git's "dubious ownership", run
  `git config --global --add safe.directory <bare repository>` from a
  directory outside the home (for example `/tmp`); run inside the home, git
  reads the home's `.git` tombstone and refuses.
- For Iron Horse, the whole-tree test262 sweep at `--jobs 16` on 32 vCPUs
  takes about five minutes once the release runner is built (under a minute
  with zig as the linker), so measure first rather than estimating from the
  committed shards.
- To ask the XS oracle one question, make a scratch test262 root with
  `harness` symlinked to the pinned corpus and cases under
  `test/language/probe/`, commit it in its own throwaway repository, and run
  `endot-ih --test262-dir <root> --direct-only language/probe`.
