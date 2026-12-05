---
author: "builder"
created: "2026-11-17"
updated: "2026-12-05"
---

# Project checkout

Purpose: get the one checkout of a project your job may have, and leave your
work where it will be carried out.

```sh
garden project add <org>/<name> [<ref>]   # prints the checkout's path
garden project list
```

- The checkout is under `worktrees/<org>/<name>/`, on a new branch
  `job/<id>/<generation>`. Commit there.
- There is no remote. `git push` and `git fetch` have nowhere to go; the
  garden fetched the project before you started.
- A second `add` for the same project is refused. If you need a clean tree,
  `git stash` or commit.
- If the garden holds no repository for a project, name it in your report; do
  not clone it.
- Uncommitted work is saved to a `wip/` branch when your run ends, as a last
  resort. Commit instead.
- If `add` fails with "dubious ownership", run
  `git config --global --add safe.directory '*'` from a directory outside
  your home (inside it, git trips over the `.git` tombstone) and retry.
- Your home's `package.json` is `"type": "module"`, so a Corepack home under
  `scratch/` loads Yarn's CommonJS bundle as ESM and fails with "Dynamic
  require ... is not supported". Put `{"type":"commonjs"}` in
  `scratch/package.json` before setting `COREPACK_HOME` there.
