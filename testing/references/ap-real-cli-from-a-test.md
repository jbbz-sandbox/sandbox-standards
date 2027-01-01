---
kind: anti-pattern
---

# A test's child process that can reach the real CLI

## What it looks like

```ts
const child = spawn(process.execPath, [helper], {
  env: { PATH: `${stubs}:${process.env.PATH}` },
});
await once(child, "exit");
```

## Why it's wrong

The real `docker` is still on the path. When an assertion fails or the runner is killed, the
child lives on, the stub folder is cleaned up, and the next call runs the real program. The
SW-1226 and SW-1201 tests could both have sent `docker rm` to the host this way. Review caught
them.

## The fix

Only the stubs are on the path, the home folder is a temp one, and a child that hangs is stopped:

```ts
const child = spawn(process.execPath, [helper], {
  env: { PATH: stubs, HOME: tempHome },
  timeout: 10_000,
});
try {
  await once(child, "exit");
  expect(readFileSync(calls, "utf8")).toBe("rm web\n");
} finally {
  child.kill();
}
```

- Without `HOME`, node's `os.homedir()` returns the real home folder, even when the test run set
  a temp one.
- `process.execPath` starts node by its full path, so node needs no place on `PATH`.
- When the runner itself is killed, neither `timeout` nor `finally` runs. Then only the stub-only
  `PATH` and the temp `HOME` protect the machine.
