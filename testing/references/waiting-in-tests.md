---
kind: example
---

# Waiting in a test

## The code polls: step a fake clock

```ts
afterEach(() => vi.useRealTimers());

test("returns once the service is ready", async () => {
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "Date"] });
  let polls = 0;
  let settled = false;
  const done = waitUntilReady(() => ++polls > 100, 5_000).finally(() => {
    settled = true;
  });
  for (let i = 0; i < 200 && !settled; i++) await vi.advanceTimersByTimeAsync(5_000);
  expect(settled).toBe(true);
  await done;
});
```

The loop has its own limit, so code that never settles fails the test. Don't use
`shouldAdvanceTime` with `advanceTimeDelta`: it still runs at real speed. SW-1159's test of a
10-minute stall hit vitest's 180 s timeout until it stepped the clock this way.

## The test waits for something real: give it a deadline

```ts
async function waitForFile(path: string, limitMs = 10_000): Promise<void> {
  const deadline = Date.now() + limitMs;
  while (!existsSync(path)) {
    if (Date.now() > deadline) throw new Error(`${path} did not appear in ${limitMs} ms`);
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}
```

SW-1306's test waited for a file with no limit. When the code broke, it kept node running for
600 s instead of failing.
