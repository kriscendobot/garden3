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

## Iron Horse builds in a slot (learned by ih-cov-d4, 2026-12-08)

- `git config --global` fails inside the home because the slot's `.git` is
  a tombstone file; run it from `/tmp`.
- `full-run.sh` checks that `c/moddable` is a clean git checkout at the
  recorded gitlink, so a tarball copy of Moddable's `xs/` is refused. In the
  checkout: `git -C c/moddable init`, add the Moddable remote, `git fetch
  --depth 1 origin <pin>`, `git checkout <pin>` (about 17 seconds).
- To ask both engines one question, build a scratch test262 root: copy the
  corpus `harness/` beside a `test/language/<name>/` of your own files, then
  run `endot-ih --test262-dir <root> --json out.json language/<name>` with
  the oracle on. Reasons such as `abort-value-differs: oracle="…"
  ironhorse="…"` carry both values, so a probe that throws
  `new Test262Error(String(value))` shows what each engine computed.
  `--no-oracle` hides the values. Parse the JSON with node; the reasons hold
  escaped quotes that defeat grep.
- `compile-diff <subtree>` reads only the checked-in subset under
  `packages/test262-runner/test262/test`; drop probe files in a new
  directory there, run, and delete the directory.
- On a 32-core host the whole-tree sweep at `--jobs 16` takes about four
  minutes, so remeasuring after a change is cheap.
