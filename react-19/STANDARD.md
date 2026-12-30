---
domain: react-19
applies_to:
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/components/**"
  - "**/hooks/**"
phase: [implement, review]
task_signatures:
  - "react 19"
  - "useoptimistic"
  - "useactionstate"
  - "useformstatus"
  - "server action"
  - "use server"
  - "use client"
  - "server component"
  - "rsc"
  - "react compiler"
  - "use("
summary: React 19 rules — actions, use(), useOptimistic, Server Components and the React Compiler.
---

# React 19 standard

For services on the `react-19` archetype. It adds to [ui](../ui/STANDARD.md), and the shared comment
rubric ([comments](../comments/STANDARD.md)) applies in full. For performance rules (waterfalls,
bundles, re-renders), load the `vercel-react-best-practices` skill.

## Rules

### Actions

- **Use the platform's pending state.** A form submits through `<form action={fn}>`,
  `useActionState` (returns `[state, formAction, isPending]`) and `useFormStatus` (read in a
  component rendered inside the form). Don't add `useState` flags for pending, error or reset.
- **A `"use server"` function is a public endpoint** (RSC frameworks only; see Server
  Components). Anyone can call it with any arguments.
  Validate its input and check the caller's authorization inside it, on the server, every
  time. Never rely on the form or the client component that calls it.
- **Return errors as state, throw only the unexpected.** An expected failure (validation,
  conflict) comes back through `useActionState`'s state. A thrown error reaches the nearest
  error boundary.

### `use()`

- **Read a promise that outlives the render.** Pass `use()` a promise created in a Server
  Component, a loader or a cache. A promise created during a client render is a new one each
  render: React warns about an uncached promise, and every re-render suspends again, shows
  the fallback and refetches.
- **Wrap the reader in `<Suspense>` and an error boundary.** `use()` suspends while pending
  and throws on rejection.
- `use()` may be called inside `if` and loops, unlike hooks, including `use(Context)`.

### `useOptimistic`

- **Update optimistically only inside an action or `startTransition`.** When the action
  settles, the value returns to the real state by itself. Don't write a manual rollback.
- Derive the optimistic value with the update function (`useOptimistic(state, (cur, next) => …)`),
  never by copying the state into a second `useState`.

### Server Components

Only in an RSC framework (Next App Router, React Router RSC mode, Waku). A client-only app
(e.g. plain Vite) has no server components or server functions: skip this section, and don't
add `"use client"` or `"use server"` there.

- **Server by default; `"use client"` marks the boundary.** Put it at the top of the file
  that is the boundary, as far down the tree as possible, not on every file.
- **Props that cross the boundary are serializable and secret-free.** No functions (except
  server functions), class instances, tokens or whole database rows. Pass the fields the
  client renders.
- **A Client Component never imports a Server Component.** Pass it in as `children` or
  another prop. Server-only modules (database clients, secrets) import `server-only`, so a
  client import fails the build.

### React Compiler

- **Check whether the app compiles with it** (`babel-plugin-react-compiler`, or the
  framework's flag, e.g. Next's `reactCompiler`) before touching memoization.
- **When it is on:** write new `useMemo`, `useCallback` or `React.memo` by hand only as an
  escape hatch (e.g. a value an effect depends on must stay stable), with a one-line comment
  why. Keep components and hooks pure (the Rules of React), since the compiler relies on it. A
  `"use no memo"` opt-out carries a one-line comment saying why.
- **When it is off:** memoize only a path you measured as hot.

### Smaller React 19 changes

- `ref` is a regular prop on function components; don't write new `forwardRef` wrappers.
- Render a context directly as its provider: `<ThemeContext value={theme}>`.

## What justifies a comment

- Why a `"use client"` boundary sits where it does, when moving it would ship more JS.
- Why a server function's check is enough (which caller can reach it and what it trusts).
- Every `"use no memo"`, and every hand-written memoization in a compiled app.

## Don't

- Don't trust a server function's arguments or the client that sends them.
- Don't create the promise you pass to `use()` during a client render.
- Don't pass secrets, tokens or full records across the `"use client"` boundary.
- Don't add `useMemo`/`useCallback`/`React.memo` by hand where the compiler runs, except as
  a commented escape hatch.
