---
author: "designer"
created: "2026-11-17"
updated: "2026-12-06"
---

# The job board

The `board` branch holds the job board and nothing else. Rules:
`src/board.js` (pure). Service: `src/boardService.js`.

## Records

A job is one YAY file whose directory is its state:

| Path | State |
| --- | --- |
| `open/<id>.yay` | posted; claimable when every job in its `after` has left the board |
| `held/<id>.yay` | waiting: for a maintainer (`hold.reason`), or, a planner, for the steps it dispatched |
| `claimed/<host>/<id>.yay` | claimed; the accepted push is the claim |
| `failed/<id>.yay` | failed terminally; still blocks its dependents |

Fields: `id`, `role`, `title`, `body` (a block string: what the worker reads),
`arc` (the envelope it draws on: an arc, `maintainer` or `foreman`;
[budget.md](budget.md)), `tier` (a model tier from `config/garden.yay`
`worker.tiers`, such as `mentat`, posted only when a maintainer asks), `priority` (0 soonest to 9), `after`, `requires`, `projects`, `plot`,
`window_s`, `posts`, `fetch`, `schedule` (§ Schedules), `posted_at`, `posted_by`, `source`; then what the board maintains:
`level`, `steps`, `under`, `abandoned`, `planner`, `replaces`, `plans`,
`plan_log`, `origin`, `cost`,
`cost_under`, `attempts`, `generation`, `claim` (a lease: `at`, `generation`,
`window_s`, `expires_at`), `expiries`, `expired_claims`, `late_runs`, `hold`,
`go_ahead` ([omega.md](omega.md), [deadlines.md](deadlines.md)), and `envelope`,
the envelope that admitted the current claim.

`watch.yay` beside the jobs is the watcher's cursor and its list of issues
still to report on ([watcher.md](watcher.md)); `quiescence.yay` is the fleet's
restart state.

A dependency is satisfied by absence. A finished job goes to the archive; a
failed one stays in `failed/` and keeps blocking until a maintainer releases or
withdraws it. A dependency cycle is refused when it would be created.

## Operations

| Method | Does |
| --- | --- |
| `post` | adds a job; idempotent by id |
| `claim` | takes the first ready job this host may run |
| `complete(id, done)` | archive first, then leave the board; only the holding host may |
| `complete(id, failed)` | moves to `failed/` |
| `complete(id, withdrawn)` | a maintainer's act, in any state |
| `handoff` | a job out of time is archived and a planner takes its place: the planning event ([omega.md](omega.md)) |
| `plan` | a planner dispatches the remaining steps as its children |
| `release` | back to `open/`: a requeue, or a maintainer's go-ahead on a held or failed job |
| `abandon` | back-tracks a job and its subtree |
| `sweep` | deterministic upkeep, on every host: reopen a job whose steps are done, drop a claim the archive already has, expire every claim whose lease has run out ([deadlines.md](deadlines.md)), post every schedule's job that is due |
| `schedule`, `unschedule` | set or remove a job the board posts on a cadence (below) |
| `settled(prefix)` | the archived jobs whose ids start with a prefix, newest first |

## Schedules

A schedule is `schedules/<id>.yay` beside the jobs: `every_s` (300 or more),
the `job` to post (checked when scheduled, as `post` checks it), and `last`,
the instance last posted. The sweep posts `<id>-<yyyymmddthhmm>`, carrying
`schedule: <id>`, when `every_s` has passed since the last and no instance is
open, held or claimed. So a slow instance delays the next and two never run
at once; a failed instance stays in `failed/` and does not stop the next.
Scheduling an id again replaces its job and cadence.

Three fields exist for a scheduled job that keeps other work going (the
[press](../roles/press/AGENT.md)), and any job may be posted with them:

- `posts`: `{prefix, tiers, max}`, a grant to post jobs. The run lists jobs
  in `outbox/post.yay`; when it settles as done, dispatch posts those whose
  id starts with `prefix`, whose tier (if any) is in `tiers`, at most `max`,
  on the run's own arc, keeping only `id`, `role`, `title`, `body`, `tier`,
  `projects`, `requires`, `after`, `fetch`, `priority` and `window_s`. A posted
  job never carries a grant or a lent credential. What is refused is logged
  and noted in the journal. Only a poster on the steward's side sets `posts`:
  the watcher does not, and a plan's steps do not inherit it. A grant that
  names `mentat` is a maintainer's standing word for that tier, for those ids.
- Before such a job runs, dispatch lays `inputs/board.yay` (the jobs under
  its prefix on the board, and those settled) and `inputs/harvest/<id>/`
  (each settled job's `harvest.yay` and the text files of its outbox) in its
  home, since a slot reaches neither the board nor the harvest.
- `fetch`: branches of the job's projects that dispatch fetches into the
  mirror before the job runs, so it starts from today's base. Name base
  branches only: a pull request's head is published under a lease against
  the head the mirror last saw ([pull-requests.md](pull-requests.md)).

Built and tested (`test/schedule.test.js`). Not built: a schedule's cost
against its arc is only the sum of its instances', with no cap of its own.

Claim order is the arc's rank on the slate, then lowest level, then priority,
then age. A job is skipped when it requires a capability the host has not
verified, is pinned to another host (`host=<name>`) or plot, or its arc cannot
admit it ([budget.md](budget.md)). A host installs what the next job needs
*before* claiming it, and a job no host can run is shown as unplaceable
([capabilities.md](capabilities.md)).

## Between hosts

Any host may post and claim. Contention is settled by the push
([shards.md](shards.md)); two hosts racing for one job is tested. A host's
claims live under its own directory, so a host that vanishes is visible. Every
claim is a lease that any host expires once it has run out, without waiting
to learn that the run stopped ([deadlines.md](deadlines.md)); a quiescence
that marks a host absent releases its claims at once
([quiescence.md](quiescence.md)). A result from a run that no longer holds
its claim is refused (`superseded`, `not-held`) and set aside.

The archive is `done/<YYYY>/<MM>/<id>.yay`: the record as it left, with
`outcome` (`done`, `withdrawn`, `abandoned`), `completed_at`, its level, its
cost and its report.

## Ported from

- The prior garden: `scripts/jobs/claim-job.sh`, `complete-job.sh`,
  `post-job.sh`, `reaper.sh` (`GARDEN_CLAIM_TTL=14400`), the lane names in
  spirit (`todo`, `doin`, `tada`, `plan`), `requires:` with `host=`.
- The tower: jobs as strict YAY with the body a block string; the jobs branch
  apart from the journal.

## What changed

- One file per job, in YAY, written canonically (sorted keys), so two writers
  produce the same bytes.
- No `plan/` lane with gates and a promoter: a job is open or it is held with
  a reason. The prior garden's foreman, auction, reputation, gauntlet,
  orchestration records and reaper doom logic are not ported.
- `work/`, `inbox/`, `msgs/` and `jobs/index/` are gone from the board. A
  running job's inbox was how the prior garden delivered deadline nudges;
  those now arrive in the turn ([wrap-it-up.md](wrap-it-up.md)).
- Completed jobs leave the branch instead of accumulating in `tada/`.

## Status

Implemented and tested (`test/board.test.js`, `test/boardService.test.js`).
Issues and comments on the garden's own repository become posts and verbs
through the watcher ([watcher.md](watcher.md)).

## Open questions

1. **Messages to a running job.** There is no inbox. Is a maintainer's comment
   on an in-flight issue to reach the running job, or the job's next run?
2. **Failed jobs block forever** until a maintainer acts. The prior garden
   requeued, doomed and parked by rule. Is plain blocking, surfaced weekly at
   the quiescence, enough?
