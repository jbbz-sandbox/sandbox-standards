---
domain: testing
applies_to:
  - "**/*.spec.ts"
  - "**/*.test.ts"
  - "**/e2e/**"
  - "**/__tests__/**"
  - "**/*_test.py"
  - "**/test_*.py"
  - "**/*.test.mjs"
  - "**/*.test.cjs"
  - "**/*.test.js"
  - "**/test/**"
phase: [implement, review]
task_signatures:
  - "unit test"
  - "unit-test"
  - "integration test"
  - "contract test"
  - "e2e"
  - "mocking"
  - "test coverage"
  - "jest"
  - "vitest"
  - "pytest"
summary: Test boundaries in a distributed system — unit vs integration vs contract tests, what to mock at a service seam.
---

# Testing standard

Where to draw test boundaries in a system of cooperating services.

## Rules

- **Test at the right seam** — unit-test pure logic in isolation; integration-test
  a service against its real dependencies in the workspace's containers; never mock the
  thing actually under test.
- **Contract over end-to-end for cross-service** — assert the boundary contract
  (schema / DTO shape) rather than a brittle full-stack path when a focused
  contract test would catch the same regression.
- **Run subprocesses async under a test runner** — a test that runs a CLI
  or other child process under vitest/jest uses async `execFile` (and
  `Promise.all` for a batch), never `spawnSync`/`execFileSync`: a worker that
  blocks its event loop past the runner's RPC timeout (vitest: 60 s, "Timeout
  calling onTaskUpdate") fails the whole run under load.
- **Reproduce load-dependent failures with a stub or delay, never by saturating the
  host** — a test that fails "under load" gets a deterministic stand-in, such as a PATH
  stub that sleeps past the limit. The stand-in causes the bad result itself (drops the
  output, ends the process), not only the conditions for it: a test that stalled a reader to
  lose output failed on a CI runner where none was lost. Keep 10 s or more
  between the stub's delay and the limit, since starting a stub can take seconds on a busy
  host, and run it in the full suite before shortening it. CPU hogs slow every workspace on
  the machine and can outlive the run.
- **A spawned child that can reach a real CLI gets a stub-only PATH** — when a test starts
  a process that may itself run `docker`, `gh`, `git push` or another CLI with side
  effects, set that child's `PATH` to the stub folder alone, never `stub:$PATH`, and its
  `HOME` to a temp folder. Give each child a timeout, and kill it in `finally`.
- **Step polled waits with faked timers, not real time** — a test of a loop that sleeps
  between polls fakes only `setTimeout`, `clearTimeout` and `Date`, and steps the clock
  until the call settles. The code under test waits on the global `setTimeout`, not
  `node:timers/promises`, which the fake does not patch. See
  [references/waiting-in-tests.md](references/waiting-in-tests.md).
- **Every real-time wait in a test has a deadline that fails it** — a loop that polls for
  a file, a port or an output line throws after a fixed limit, well under the runner's
  timeout. A promise that waits on a child also rejects when the child exits. Otherwise a
  broken test hangs the run instead of failing. See
  [references/waiting-in-tests.md](references/waiting-in-tests.md).
- **A global env var in a test script is read by the whole suite** — before a
  test script or runner config sets `CI`, `NODE_OPTIONS` or another variable the
  runner reads (vitest's snapshot mode, for one), grep the suite for reads of it
  (`skipIf`, `process.env`) and compare the skipped-test count with a baseline
  run.
- **A bug-fix test fails without the fix** — run each new test against the
  unfixed code (revert the fix, or write the test first) and see it fail
  before calling the fix tested. A test that passes either way guards nothing.
- **When a change starts filling state that used to stay empty, retest the old
  callers with it filled** — a queue, cache, lock file or table that was always
  empty in practice hides how every existing caller behaves once it isn't. List
  those callers and give each one a test with the state filled, not only the
  new path.
- **A test that something did not happen also shows the path ran** — "the stub
  saw no call" passes just as well when the code stopped earlier for another
  reason. Assert a line or state that only the guarded path produces as well
  (a command that failed on a missing config file before the guarded call passed
  such a test).

## Don't

- Don't mock the unit under test to make a test pass — you are then testing the
  mock, not the code.
- Don't leave the real `PATH` on a spawned child that may run `docker`, `gh` or `git push` — [references/ap-real-cli-from-a-test.md](references/ap-real-cli-from-a-test.md)

## Going deeper

| When you're doing | Read |
|---|---|
| testing code that waits, polls or times out | [references/waiting-in-tests.md](references/waiting-in-tests.md) |
| spawning a process that may run `docker`, `gh` or `git push` | [references/ap-real-cli-from-a-test.md](references/ap-real-cli-from-a-test.md) |
