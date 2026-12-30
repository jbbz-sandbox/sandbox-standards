---
domain: cli
applies_to:
  - "**/bin/**"
  - "**/cli/**"
  - "**/commands/**"
phase: [implement, review]
task_signatures:
  - "exit codes"
  - "--json output"
  - "cli command"
summary: Command-line tools — exit codes, stdout for results and stderr for the rest, stable --json.
---

# CLI standard

For code that runs as a command. The globs also match tests and helpers in a `cli` folder,
which can skip it. The shared comment rubric ([comments](../comments/STANDARD.md)) applies in full.

## Rules

- **Exit 0 only when the command did what was asked.** Each kind of failure a caller would
  handle differently has its own non-zero code (bad usage, not found, try again later), and
  the help or reference lists them. Everything else exits 1.
- **Results go to stdout, everything else to stderr.** Logs, progress, warnings and prompts
  on stderr keep `tool | jq` and `tool > file` clean.
- **With `--json`, stdout holds one JSON document and nothing else.** That includes failure:
  print an object with the error's code and message, and still exit non-zero.
- **`--json` fields are only added.** Scripts depend on them, so renaming, removing or
  retyping one is a breaking change. A test pins the field names.

## Don't

- Don't print an error and exit 0.
- Don't make a caller read the text of a message to learn which failure it was.
- Don't print colors or a spinner when the output is not a terminal.
