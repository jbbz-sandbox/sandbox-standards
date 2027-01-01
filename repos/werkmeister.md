---
repo: werkmeister
summary: Generated files and config-compiler quirks (Caddy, compose, skills).
---

# werkmeister — repo notes

Watch for **generated files** and **config-compiler quirks**. `~/.werkmeister/infra/`, and a
workspace's `compose.yml`, `.env` and `.claude/`, are written by `werkmeister feature up` and
`werkmeister workspace init`. A hand-edit there is overwritten, so the comment that earns its
place explains why a generator emits something surprising.

```
# No cookie, or one naming a feature that isn't serving this service.
# Matched on `/*` rather than left bare: the more specific selector
# sibling still wins, and the structural lint's bare-vs-scoped route-drop
# guard stays meaningful instead of firing on every reload.
```

Also worth a comment here: **fail-open doctrine** in anything that runs as a hook (a
broken hook must never tax or block every edit), and **marker-based merges** into
user-owned files like `.claude/settings.json`, where the generator owns only the entries
carrying its marker and must preserve everything else.
