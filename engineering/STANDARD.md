---
domain: engineering
universal: 2
applies_to:
  - "**/*"
phase: [implement, review]
summary: Cross-cutting engineering constraints — architectural fit, additive & reversible change, performance budgets, smallest-change discipline, and reviewable PRs.
---

# Engineering standard

The constraints every code change must meet, whatever file you are in. The how for a
service boundary is in [service](../service/STANDARD.md).

## Rules

### Architectural fit

- **Fit the model, don't route around it.** Learn which part of
  the system owns the data you need, and ask that owner through its public
  interface. Never read another service's tables or join its data inside your
  own code. The mechanics for a service boundary are in
  [service](../service/STANDARD.md).
- **Reuse the existing pattern before inventing one.** Look for how the system already
  does this job and extend that; don't build a second mechanism beside it.
- **Read structured text with its parser, not a regex over its lines.** To decide
  something from YAML, JSON or frontmatter, use the parser the code already uses. A line
  regex misses quoted or indented keys, a leading BOM, unclosed blocks and invalid input.
- **A lookup that failed is "unknown", not "none".** Before code deletes, overwrites or
  skips a safety step because a lookup found nothing, it checks that the lookup worked:
  exit code, timeout, refused permission. When it didn't, stop with nothing changed and
  say why. Test each failure, not only the empty answer.
- **New infrastructure is a separate, surfaced decision.** A new datastore,
  queue, service, or heavyweight dependency is never smuggled in as an
  implementation detail of a feature — it is raised and justified on its own.
- **A side effect on state someone else owns is a surfaced decision.** When a
  change can stop, restart or write what another user, tenant, workspace or
  service owns (its processes, queue entries, records or files), raise that
  effect as an open question before the design is approved, with the narrower
  option beside it. Never leave it as a note in an output for the reviewer to
  spot.
- **A design that rests on platform behaviour names the check that proved it.** When a
  decision depends on what the OS, runtime or a tool can do, run a probe with the
  arguments and environment the code will really use, not a bare stand-in, and quote its
  output in the decision. If the sandbox blocks the probe, ask the person to run it before
  the decision is marked decided.
- **A scheduling, queueing or resource-sharing design is checked against its worst case
  before it is decided.** Run a small simulation or test of N contenders on the real
  costs, compare every timeout or bound with the others it races, and quote the result in
  the decision. See [references/worst-case-check.md](references/worst-case-check.md).

### Compatibility & rollout

- **Additive and non-breaking by default.** Add fields, types and endpoints; don't remove
  or repurpose ones consumers depend on. A breaking change that is really needed gets its
  own tracked deprecation with a migration path. How to measure use first is in
  [service](../service/STANDARD.md).
- **Every risky change has a rollout story.** Anything with data movement or real
  risk names its feature flag, backfill path, and a way to disable it. A change
  with no rollback path is not ready to ship.
- **Version stateful contracts instead of mutating in place.** When the
  shape or meaning of stored state changes (an order's status, a queued
  message), version it so in-flight data stays interpretable.
- **Removing a compatibility fallback starts at its migration.** Before deleting a
  fallback (an old path, config key, env var or alias), read the code that migrates its
  users: it must read everything it needs from the old location before it moves or deletes
  it. Test with a non-default value, since a default hides a value read from the wrong
  place.
- **A migration keeps what the reader prefers.** When a value moves between two stores and
  the reader takes one before the other, the move only fills gaps there and removes the
  old copy. It never overwrites a value already in the preferred place. Test it with a
  different value already there.

### Performance budgets

These are gates the code is written to and tested against — not aspirations.

- **No N+1.** Never run one query per item of a list; batch them or restructure. How to
  batch is in [service](../service/STANDARD.md).
- **Respect latency / query-complexity ceilings.** If a path has a budget, the
  design states it and a test verifies it. The cost of a first connection
  counts against the budget.

### Smallest change

- **Prefer the smallest change that correctly solves the problem.** Extend what exists; a
  rewrite needs its own stated reason ("the old code is awkward" isn't one). Don't build
  for hypothetical needs. The steps are in `w9r-ponytail`.
- **A mechanical rename ends with a review of its own diff.** A blanket
  find-and-replace changes prose, identifiers and names you meant to keep alike.
  After the pass, grep the added lines for the new name doubled
  (`git diff -U0 | grep -E '^\+.*NEW.*NEW'`) and for words it split or joined,
  and read every hit before committing.

### Reviewable PRs

- **One PR, one story, reviewable in one sitting.** Split a larger change into an ordered
  series of PRs that can each merge alone. Don't fold an unrelated refactor into a feature
  PR. Title, body and ticket conventions are in `w9r-pr`.

## Don't

- Don't stand up a parallel datastore/service/dependency inside a feature diff —
  surface it as its own decision (Architectural fit).
- Don't treat a failed lookup as an empty one — [references/ap-failed-lookup.md](references/ap-failed-lookup.md)
- Don't ship a schema/contract change that removes or repurposes a field
  consumers depend on without a tracked deprecation + migration path.
- Don't merge code that runs a query per item of a list.
- Don't open a PR that mixes an unrelated refactor into a feature, or one too
  large to review in a sitting.

## Going deeper

| When you're doing | Read |
|---|---|
| deleting or skipping something because a lookup found nothing | [references/ap-failed-lookup.md](references/ap-failed-lookup.md) |
| deciding a queue, scheduler or shared limit | [references/worst-case-check.md](references/worst-case-check.md) |
| touching the service boundary (resilience, contract evolution, perf mechanics) | [service](../service/STANDARD.md) |
| deciding whether a change is minimal / already-solved | `w9r-ponytail` (the decision ladder) |
| shaping and opening the PR | `w9r-pr` (conventions), `w9r-review` (self-review) |
