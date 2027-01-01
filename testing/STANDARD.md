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

Where to draw test boundaries in a system of cooperating services. The shared
comment rubric ([comments](../comments/STANDARD.md)) applies in full.

## Rules

- **Test at the right seam** — unit-test pure logic in isolation; integration-test
  a service against its real dependencies via the sandbox; never mock the thing
  actually under test.
- **Contract over end-to-end for cross-service** — assert the boundary contract
  (schema / DTO shape) rather than a brittle full-stack path when a focused
  contract test would catch the same regression.
- **Run subprocesses async under a test runner** — a test that runs a CLI
  or other child process under vitest/jest uses async `execFile` (and
  `Promise.all` for a batch), never `spawnSync`/`execFileSync`: a worker that
  blocks its event loop past the runner's RPC timeout (vitest: 60 s, "Timeout
  calling onTaskUpdate") fails the whole run under load.
- **Reproduce load-dependent failures with a stub or delay, never by
  saturating the host** — a test or repro that fails "under load" (a timeout, a
  starved spawn) gets a deterministic stand-in, such as a PATH stub that sleeps
  past the limit. The stand-in causes the bad result itself (drops the output,
  ends the process), not only the conditions for it: SW-1742's test stalled a
  reader to lose output, and failed on a CI runner where none was lost.
  Launching CPU hogs slows every workspace that shares the machine, and the
  hogs outlive a tool call that is moved to the background.
- **A spawned child that can reach a real CLI gets a stub-only PATH** — a
  test that starts a process which may itself run `docker`, `gh`, `git push`
  or another CLI with side effects (a watchdog, a detached helper, the code
  under test) sets that child's `PATH` to the stub folder alone, never
  `stub:$PATH`, and kills each child in `finally`. A child that outlives a
  failed assertion or a killed runner otherwise falls through to the real
  binary: SW-1226's watchdog test and SW-1201's serve test could both send
  `docker rm` to the host engine this way until review caught it.
- **Give a slow stub its headroom in seconds, checked in the full suite** —
  a stub that sleeps past (or just under) a timeout keeps ~10 s or more
  between its delay and the limit, not a ratio of the limit: spawning a stub
  can take seconds on a loaded host. Run it in the whole suite, not alone,
  before shortening it.
- **Step polled waits with faked timers, not real time** — a test of a loop
  that sleeps between polls fakes only `setTimeout`, `clearTimeout` and `Date`
  (`vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] })`)
  and steps the clock with `await vi.advanceTimersByTimeAsync(<poll>)` in a
  loop until the call settles; `shouldAdvanceTime` with `advanceTimeDelta`
  still runs at real speed. The code under test waits on the global
  `setTimeout`, not `node:timers/promises`, which the fake does not patch.
  SW-1159's 10-minute stall test hit vitest's 180 s timeout until both
  changed.
- **Every real-time wait in a test has a deadline that fails it** — a loop
  that polls for a file, a port or a child's output line throws after a fixed
  limit (seconds, well under the runner's timeout), and a promise that waits
  on a child also rejects when the child exits. Otherwise a revert-to-red
  check hangs the run instead of failing: SW-1306's serve test waited on a
  stub's marker file with no limit and kept node alive for 600 s when the
  handshake broke.
- **A global env var in a test script is read by the whole suite** — before a
  test script or runner config sets `CI`, `NODE_OPTIONS` or another variable the
  runner reads (vitest's snapshot mode, for one), grep the suite for reads of it
  (`skipIf`, `process.env`) and compare the skipped-test count with a baseline
  run: `CI=1` silently skipped three cold-start tests (SW-567).
- **A bug-fix test fails without the fix** — run each new test against the
  unfixed code (revert the fix, or write the test first) and see it fail
  before calling the fix tested. A test that passes either way guards nothing.
- **A feasibility probe runs what the code will run** — a probe that
  settles a design (a container, a network path, a subprocess) uses the
  argv and env the code will build, not a bare stand-in. SW-1135's
  research probe ran `node:22` with no env; the seeded env's stub-only
  `PATH` then hid the image's entrypoint, found only at the exercise.
- **When a change starts filling state that used to stay empty, retest the old
  callers with it filled** — a queue, cache, lock file or table that was always
  empty in practice hides how every existing caller behaves once it isn't. List
  those callers and give each one a test with the state filled, not only the
  new path.
- **A test that something did not happen also shows the path ran** — "the stub
  saw no call" passes just as well when the code stopped earlier for another
  reason. Assert a line or state that only the guarded path produces as well
  (SW-1074: `feature status --intercepts` failed on a missing services.yaml
  before the intercept read, and the no-call check still passed).
- **Time summed from parallel sources merges overlaps first, and a test covers
  an overlap** — waits, busy time or durations that come from parallel
  sessions, queues or workers can cover the same minutes. Merge each kind's
  intervals (and all kinds' together for a remainder such as "working") before
  summing, and give the test one partial and one full overlap. SW-1099's stage
  split subtracted a person wait and a capacity wait at the same time twice; no
  fixture had overlapping waits, so it took three review rounds.

## Don't

- Don't mock the unit under test to make a test pass — you are then testing the
  mock, not the code.
