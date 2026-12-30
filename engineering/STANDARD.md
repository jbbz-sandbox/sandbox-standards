---
domain: engineering
universal: 2
applies_to:
  - "**/*"
phase: [implement, review]
summary: Cross-cutting engineering constraints — architectural fit, additive & reversible change, performance budgets, smallest-change discipline, and reviewable PRs.
---

# Engineering standard

The cross-cutting constraints the **code artifact** must satisfy, independent of
which file you are in. This is the universal architectural base — loaded on every
code edit alongside the comment rubric ([comments](../comments/STANDARD.md)), never gated
to a file type. It states the *posture*; the file-type mechanics that enforce it
live in the domain standards this doc points at ([service](../service/STANDARD.md) for the
service boundary in particular). Read those for the how; this for the always-true
what.

## Rules

### Architectural fit

- **Fit the model, don't route around it.** Learn which part of
  the system owns the data you need, and ask that owner through its public
  interface. Never read another service's tables or join its data inside your
  own code. In a federated GraphQL graph, that means returning an `@key`
  reference and letting the router resolve it; the mechanics are in
  [service](../service/STANDARD.md).
- **Reuse the existing pattern before inventing one.** Look for how the
  system already does this job (how data is kept in sync, how search is served,
  where access is checked) and extend that; don't stand up a parallel mechanism
  that does the same job differently.
  This is `ponytail` rung 2 (already in the codebase) at the architecture scale.
- **Read structured text with its parser, not a regex over its lines.** To
  decide something from YAML, JSON or frontmatter, parse it with the parser
  the code already uses and check the result. A line regex misses quoted or
  indented keys, a leading BOM, unclosed blocks and invalid input, and each
  one surfaces later as a review round. (sw-1440-pr-file-group, PR #1234:
  three rounds before the check parsed the YAML.)
- **A lookup that failed is "unknown", not "none".** Before code deletes,
  overwrites or skips a safety step because a lookup found nothing in use, it
  checks that the lookup worked: exit code, timeout, refused permission. When
  it didn't, stop with nothing changed and say why. Test each failure, not only
  the empty answer. (sw-1570-rebase-init-group, werkmeister PR #1343: a `docker
  ps` that timed out read as "no containers running"; two review rounds.)
- **New infrastructure is a separate, surfaced decision.** A new datastore,
  queue, service, or heavyweight dependency is never smuggled in as an
  implementation detail of a feature — it is raised and justified on its own.
- **A side effect on state someone else owns is a surfaced decision.** When a
  change can stop, restart or write what another user, tenant, workspace or
  service owns (its processes, queue entries, records or files), raise that
  effect as an open question before the design is approved, with the narrower
  option beside it. Never leave it as a note in an output for the reviewer to
  spot.
- **A design that rests on platform behaviour names the check that proved it.**
  When a decision depends on what the OS, runtime or a tool can do (read another
  process's environment, fire a file-watch event, accept a CLI flag), run a
  probe and quote its output in the decision. If the sandbox blocks the probe,
  say so and ask the person to run it before the decision is marked decided.
- **A scheduling, queueing or resource-sharing design is checked against its
  worst case before it is decided.** Run a small simulation or test of N
  contenders on the real costs (each service's declared CPUs and memory), and
  compare every timeout or bound with the others it races. Quote the result in
  the decision. SW-675: "gate priority" was decided before a six-workspace run
  showed two gates each holding 3 of 6 CPUs still deadlock, and a 10-min
  starvation bound equal to the 10-min wait never fired.

### Compatibility & rollout

- **Additive and non-breaking by default.** Add fields/types; don't remove or
  repurpose ones consumers depend on. A genuinely necessary breaking change
  becomes its own tracked deprecation with a migration path, not a side effect.
  The contract-evolution mechanics (deprecation logging to measure real usage)
  are in [service](../service/STANDARD.md).
- **Every risky change has a rollout story.** Anything with data movement or real
  risk names its feature flag, backfill path, and a way to disable it. A change
  with no rollback path is not ready to ship.
- **Version stateful contracts instead of mutating in place.** When the
  shape or meaning of stored state changes (an order's status, a queued
  message), version it so in-flight data stays interpretable.
- **Removing a compatibility fallback starts at its migration.** Before deleting
  a fallback (an old path, config key, env var or alias), read the code that
  migrates its users, in order: whatever it reads from the old location must be
  read before it moves or deletes that location. Test the migration with a
  non-default value — a default hides a value read from the wrong place.
- **A migration keeps what the reader prefers.** When a value moves between
  two stores (config file to secrets file, old key to new key) and the reader
  takes one before the other, the move never overwrites a value already at the
  place the reader prefers: it only fills gaps and removes the old copy. Test it
  with a different value already at the destination.

### Performance budgets

These are gates the code is written to and tested against — not aspirations.

- **No N+1.** Resolvers must not fan out per-item queries; batch (dataloader) or
  restructure. The batching mechanics live in [service](../service/STANDARD.md); this is
  the flat prohibition that holds everywhere.
- **An index is a precondition, not a follow-up.** A query pattern that needs an
  index doesn't ship without it — state the required index as part of the change.
- **Respect latency / query-complexity ceilings.** If a path has a budget, the
  design states it and a test verifies it. The cost of a first connection
  counts against the budget.

### Smallest change

- **Prefer the smallest change that correctly solves the problem.** Extend what
  exists rather than rewriting it; a greenfield reimplementation needs an
  explicit, separately-justified reason ("the old code is awkward" isn't one).
  Don't build for hypothetical future requirements. This is the `ponytail`
  decision ladder — load it and apply it; this bullet is the reminder that it
  governs architecture, not just line-level code.
- **A mechanical rename ends with a review of its own diff.** A blanket
  find-and-replace changes prose, identifiers and names you meant to keep alike.
  After the pass, grep the added lines for the new name doubled
  (`git diff -U0 | grep -E '^\+.*NEW.*NEW'`) and for words it split or joined,
  and read every hit before committing.

### Reviewable PRs

- **One PR, one story, reviewable in one sitting.** A change that can't be
  reviewed in a single pass is split into an ordered sequence of
  independently-mergeable PRs. A 2,000-line PR is a process failure, not a big
  feature. Don't fold an unrelated refactor into a feature PR — separate them.
  The PR *conventions* (title, body, ticket, Jira transition) belong to `w9r-pr`;
  this is only the *sizing* discipline that shapes the diff before you get there.

## Don't

- Don't stand up a parallel datastore/service/dependency inside a feature diff —
  surface it as its own decision (Architectural fit).
- Don't ship a schema/contract change that removes or repurposes a field
  consumers depend on without a tracked deprecation + migration path.
- Don't merge a resolver that fans out per-item queries, or a query that needs an
  index without the index.
- Don't open a PR that mixes an unrelated refactor into a feature, or one too
  large to review in a sitting.

## Going deeper

| When you're doing | Read |
|---|---|
| touching the service boundary (REST/GraphQL, resilience, contract evolution, perf mechanics) | [service](../service/STANDARD.md) |
| deciding whether a change is minimal / already-solved | `ponytail` (the decision ladder) |
| shaping and opening the PR | `w9r-pr` (conventions), `w9r-review` (self-review) |
