---
kind: anti-pattern
---

# A failed lookup read as "nothing found"

## What it looks like

```ts
const out = await run("docker", ["ps", "-q"]).catch(() => ({ stdout: "" }));
if (out.stdout.trim() === "") await removeFiles();
```

## Why it's wrong

The `catch` turns "I couldn't ask" into "there are none". In werkmeister (PR #1343), a
`docker ps` that timed out read as "no containers running". It took two review rounds to find.

## The fix

Let the failure stop the work, with nothing changed:

```ts
let out: { stdout: string };
try {
  out = await run("docker", ["ps", "-q"], { timeout: 10_000 });
} catch (cause) {
  throw new Error("Can't tell whether containers are running. Nothing was removed.", { cause });
}
if (out.stdout.trim() === "") await removeFiles();
```

Test three cases: the lookup fails, it finds nothing, and it finds something.
