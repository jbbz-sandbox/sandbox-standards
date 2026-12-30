---
domain: typescript
applies_to:
  - "**/*.ts"
  - "**/*.mts"
  - "**/*.cts"
  - "**/*.mjs"
phase: [implement, review]
task_signatures:
  - "abortsignal"
  - "abortcontroller"
  - "deep import"
  - "typed error"
summary: TypeScript and Node — package boundaries, typed errors, cancellation with AbortSignal.
---

# TypeScript standard

The shared comment rubric ([comments](../comments/STANDARD.md)) applies in full.

## Rules

### Package boundaries

- **A package has one public entry point.** Its index exports what other packages need and
  nothing else, and `exports` in `package.json` names it. Add a second entry only for a
  separate audience, such as a browser build. This is about the package's edge: folders
  inside it don't need index files, and code inside imports from the file directly.

### Errors

- **An expected failure is an error class with a stable `code`.** Callers branch on the
  class or the code. The message is for people and can change at any time.

### Cancellation

- **A function that waits or does I/O takes an optional `signal: AbortSignal`** and passes
  it to every call that accepts one. Combine it with a timeout through
  `AbortSignal.any([AbortSignal.timeout(ms), ...(signal ? [signal] : [])])`, since `any`
  throws on `undefined`. Which calls need a timeout is in [service](../service/STANDARD.md).
- **A cancelled call is not a failure.** Let the abort reach the caller: don't retry it or
  log it as an error. Release what the call started, such as timers, listeners and child
  processes. A timeout is a failure, so tell the two apart by the signal's `reason`.

## Don't

- Don't match on `error.message` to decide what to do.
- Don't accept a `signal` and then leave it out of the calls underneath.

## Checked by tools

Turn these on in the repo instead of looking for them in review:

- An import by package name that reaches inside another package: an `exports` map in that
  package, and `tsc`. A relative path into another package still needs a reviewer.
- A thrown string: biome `style/useThrowOnlyError`.
- A rethrow that loses the original error: biome `style/useErrorCause`.
