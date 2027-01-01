---
kind: example
---

# Check a shared limit against its worst case

A few lines are enough to show whether a design can get stuck:

```js
// Each gate takes one CPU at a time and keeps it until it has all it needs.
function run({ cpus, gates, need }) {
  const held = Array(gates).fill(0);
  let free = cpus;
  for (;;) {
    let moved = false;
    for (let i = 0; i < gates; i++) {
      if (held[i] === null || free === 0) continue;
      held[i]++;
      free--;
      moved = true;
      if (held[i] === need) {
        free += need;
        held[i] = null; // finished
      }
    }
    if (held.every((h) => h === null)) return "all finished";
    if (!moved) return `stuck, holding ${held.join(" and ")}`;
  }
}

console.log(run({ cpus: 6, gates: 1, need: 4 })); // all finished
console.log(run({ cpus: 6, gates: 2, need: 4 })); // stuck, holding 3 and 3
```

One gate alone works, so a test with one never shows the problem. Use the real costs: each
service's declared CPUs and memory.

Then compare the time limits. In SW-675 a waiting gate was to get priority after 10 minutes, but
it also gave up after 10 minutes, so the priority never took effect. That design had been decided
before a run with six workspaces showed this, and two gates stuck holding 3 of 6 CPUs each.
