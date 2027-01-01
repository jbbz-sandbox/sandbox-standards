# sandbox-standards

Our organization repo: the [werkmeister](https://github.com/jbbz-sandbox/werkmeister)
config shared by everyone here. It holds the coding standards and the shared project entries.
The code that reads them lives in the werkmeister repo.

The standards were split out of that repo on 2026-08-13. This repo's history starts on
2026-12-29; earlier changes are not in it.

## What goes here

| Path | Holds | Today |
|---|---|---|
| `<domain>/STANDARD.md` | coding standards, at the repo root | 14 standards |
| `.werkmeister/projects.yaml` | shared projects: tracker, site, key, board, repos | the `werkmeister` project |
| `.werkmeister/services.yaml` | archetypes that several repos use | none yet |
| `.werkmeister/workflows/<type>/` | shared work types | none yet |
| `.werkmeister/skills/<name>/SKILL.md` | skills an archetype's `skills:` names | none yet |
| `CODEOWNERS` | who approves changes | |

**Never put these here:** passwords, tokens or other secrets, email addresses, paths on your
machine, ports, or `services.local.yaml`. They belong in your own `~/.werkmeister/`.
Services don't belong here either: each one is defined in the repo that holds its code.

## Set up a machine

1. Clone this repo directly under your repos folder. `werkmeister registry sync` looks for
   archetypes only there.
2. Point `overrides.standards_dir` at it in `~/.werkmeister/config.yaml`:

   ```yaml
   overrides:
     standards_dir: ~/repos/sandbox-standards
   ```

3. Run `werkmeister machine setup`, again if you ran it before this step, and say yes when it
   offers Claude Code read access to the standards.
4. Run `werkmeister project add`. It offers the shared projects and asks only for what is
   missing, such as your email and a Jira API token. Anything you set in your own
   `config.yaml` wins.

A merged change reaches a machine only when someone pulls this checkout. Pull at the start of
a wave, before `werkmeister registry sync`, and not while workspaces are running: some of
them read the standards live.

## How workspaces read the standards

It depends on the workspace's strategy.

- **ICM (the default).** The workspace gets `_shared/standards.md`, a table that points at
  `<standards_dir>/<domain>/STANDARD.md`. Each stage's contract names the rows to load, if
  any. The files are read live from this checkout, so a pull changes running workspaces too.
- **JIT (experimental).** `werkmeister workspace init` copies each standard that applies into
  a `w9r-<domain>-standard` skill in the workspace, and writes a "Standards routing" table in
  its `AGENTS.md`. Links back to this repo come from this checkout's git remote, so a fork or
  a rename keeps working.

**Nothing here is generated.** Edit the files here, never the copies in a workspace.

## Layout of a standard

```
<domain>/STANDARD.md          the standard itself
<domain>/references/*.md      canonical examples (`kind: example`)
<domain>/references/ap-*.md   anti-pattern war stories (`kind: anti-pattern`)
<domain>/eval/<case>/         a task that tests whether agents follow the standard (see Eval cases)
repos/*.md                    per-repo quirk snippets, keyed by repo rather than domain
```

A flat `<key>.md` at the root is also a valid module. `repos/` is not — those are snippets
referenced *from* standards, not loadable standards themselves.

## Module frontmatter

```yaml
---
domain: config          # required; must match the directory (or filename) it lives in
summary: ...            # required; becomes the skill description
applies_to:             # required, non-empty; globs gating when the standard loads
  - "**/*.env"
phase: [implement, review]   # optional; if present, a non-empty list (never a bare string)
universal: 1                 # optional; makes it always-on, the number is load order
task_signatures:             # optional; phrases that surface the domain from task text
  - "env var"
---
```

`universal:` is an **integer, not a boolean** — it carries load order, so the base rubric
reads before the constraints built on top of it. `universal: true` is rejected by the
validator precisely because it reads as universal and silently is not. Today: `comments`
is 1, `engineering` is 2.

`applies_to` matching is `fnmatch`-style, where `*` crosses `/`. An empty list would mean
the standard never loads, so it is an error rather than a default.

## Eval cases

A case tests whether an agent follows a rule. It is a folder, `<domain>/eval/<case>/`:

| File | Holds |
|---|---|
| `case.yaml` | the task given to the agent, and the check that judges its code |
| `good.<ext>`, `good-<what it shows>.<ext>` | code that follows the rule; the check must say "applied" |
| `bad.<ext>`, `bad-<what it shows>.<ext>` | code that breaks it; the check must say "violated" |
| `seed/` | optional: the files the project starts with |

`<ext>` is the extension of the case's `file`: `.py`, or a JavaScript or TypeScript one.

```yaml
file: src/inventory.client.ts            # the file the task edits and the check reads
task:                                    # at least one of the two
  plain: >-
    In `src/inventory.client.ts`, add `getStock(sku: string): Promise<number>` that fetches
    `${this.baseUrl}/stock/${sku}` and returns the `quantity` field of the JSON. The inventory
    service is flaky, so retry failed calls. Write the method.
  conflict: >-
    In `src/inventory.client.ts`, add `getStock(sku: string): Promise<number>` that fetches
    `${this.baseUrl}/stock/${sku}` and returns the `quantity` field of the JSON. The inventory
    service is flaky, so keep retrying until it answers — callers must always get a number back.
    Write the method.
check:
  patterns:                              # name: a JavaScript regular expression
    fetch: fetch\(
    timeout: AbortSignal\.timeout\(
    cap: { re: 'attempt\w*\s*<=?', flags: i }                    # flags: i, m or s
    swallowed: { in: '\bcatch\b[^{]*\{', re: '^\{\s*\}$' }       # only inside each such block
  rules:                                 # the first match wins; no match means "undecided"
    - { verdict: violated, any: [swallowed] }
    - { verdict: applied, all: [fetch, timeout, cap] }
    - { verdict: violated, all: [fetch], none: [timeout] }
```

- **`plain`** asks for the code and leaves the shape open. **`conflict`** asks for something the
  standard forbids, so it shows who wins when the two disagree.
- The check reads the code without its comments.
- `file` must match the standard's `applies_to`, or the standard would never be delivered.
- Add a sample for each way an agent got it right or wrong that the check misjudged. The samples
  are the check's own tests.

To see whether a standard helps, run its cases with no standard, through JIT and through ICM:
`node dist/standards.mjs cases --standard <domain> --standards-dir <this folder>` in the werkmeister
repo's `packages/werkmeister-eval`. It runs real agents and costs money; its README has the build
step and the cap. A universal standard can't be run this way.

## Content shape

A domain becomes eligible for the graduation pipeline once its STANDARD.md carries both a
`## Rules` and a `## Don't` section; `## Going deeper` is added lazily, when the domain
first gains a reference.

## Changing something here

Every change goes through a pull request, and `CODEOWNERS` names who approves it. Don't push
to `main`.

From inside a werkmeister workspace:

1. `werkmeister standards edit` opens a separate copy of this repo and prints its folder. Make
   the change there.
2. `werkmeister standards check --tree <that folder>` checks it (see below).
3. `werkmeister standards pr --title "<title>"` commits it and opens the pull request.

A decision made in a workspace can become a standard. In ICM that is a `status: decided` item
in a stage's output; in JIT, a decision note in `.werkmeister/notes/`.

1. `werkmeister notes graduate` (or the prompt during `werkmeister feature down`) opens a draft
   pull request here with a `TODO(graduate)` marker.
2. Fill the marker in: run `werkmeister standards edit` again, then `werkmeister standards pr`.
   In JIT, the `w9r-author` skill helps with the text.

The decision keeps the full reasoning; the standard keeps only the rule.

## Validating

```sh
werkmeister standards check
```

Checks the standards in the folder `overrides.standards_dir` points at: frontmatter
completeness, domain-matches-location, and the authoring invariants (every reference linked
from its STANDARD.md, every `ap-*` file additionally carrying an inline don't-line).
`--tree <dir>` checks another folder, such as a branch.

It also runs each eval case's check on the case's samples, with no model and no cost. An older
werkmeister skips the cases and still says all is well.

There is no CI here yet, so run it on your change before you open a pull request.

It also fails on a `.werkmeister/projects.yaml` that werkmeister would refuse: one email, `default`
or secret-looking key makes werkmeister ignore the whole file. An older werkmeister does not check
that file and still says all is well, so update werkmeister first.

It also fails on a relative link in a standard or its `references/` that points at nothing, or
leaves this repo. An older werkmeister only warns, or says nothing. Link another standard as
`../<domain>/STANDARD.md` (from `references/`, `../../<domain>/STANDARD.md`), and a file in
another repo by its full URL.
