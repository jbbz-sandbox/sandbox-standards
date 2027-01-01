---
domain: ui
applies_to:
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/components/**"
  - "**/hooks/**"
phase: [implement, review]
task_signatures:
  - "hydration"
  - "useeffect"
  - "jsx"
  - "tsx"
  - "frontend"
  - "nextjs"
  - "next.js"
summary: UI standard — accessibility, data fetching, render/effect ordering, hydration and CDN caching caveats.
---

# UI standard

The React API itself is in [react-19](../react-19/STANDARD.md).

## Rules

### Accessibility

- **Every control has a name a screen reader can say.** An icon-only button needs an
  `aria-label`. A placeholder is not a label.
- **Use the native element first** (`button`, `a`, `select`, `dialog`). A custom menu,
  dialog or tab set works fully from the keyboard: reach it, use it, leave it.
- **Focus is always visible and never lost.** Replace an outline you remove. Focus moves
  into a dialog when it opens, and back to what opened it when it closes.
- **Text contrast is at least 4.5:1**, or 3:1 for large text, icons and control outlines.
  Check hover and dark-mode colors too.

### Data fetching

- **Loading, error and empty are three separate states, and each is shown.** An error never
  looks like an empty list, and it offers a way to try again.
- **Requests that don't depend on each other start together.** Use `Promise.all`, or fetch in
  the parent or the route loader. A child that fetches only after its parent's fetch has
  finished is a waterfall.
- **Each piece of server data has one owner**: the query library, the route loader or the
  framework's cache. Components read it from there and don't copy it into `useState`. The
  change that makes it stale also refreshes it.

### Hydration and caching

- **Comment what differs between server render and hydration**, or would mismatch if moved:

  ```ts
  // Set after mount: the server doesn't know the visitor's time zone, so formatting this
  // during render would mismatch on hydration.
  useEffect(() => setSentAt(new Date(iso).toLocaleTimeString()), [iso]);
  ```

- **A cached payload whose shape changes gets a new cache key.** Otherwise an old response
  from the CDN breaks hydration.

## Don't

- Don't put a click handler on a `div` where a `button` works.
- Don't remove a focus outline without a visible replacement.
- Don't show an empty state while loading or after an error.

## Checked by tools

Keep these on in the repo instead of looking for them in review:

- Labels tied to fields, alt text, a key handler beside a click handler: biome's `a11y` group.
