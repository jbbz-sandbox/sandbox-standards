---
domain: security
applies_to:
  - "**/*.ts"
  - "**/*.mts"
  - "**/*.cts"
  - "**/*.js"
  - "**/*.mjs"
  - "**/*.py"
  - "**/*.go"
phase: [implement, review]
task_signatures:
  - "ssrf"
  - "path traversal"
  - "shell injection"
  - "command injection"
summary: Security for server code — secrets, input at trust boundaries, SSRF, path traversal, shell commands.
---

# Security standard

For server code: services, CLIs, workers and scripts. Code that runs only in the browser
can skip it.

## Rules

### Secrets

- **A secret's value never leaves the code that uses it.** Keep it out of logs, error
  messages, URLs and command arguments, which other processes can read. Log its name, and
  pick the fields to log instead of dumping a whole request, header set or environment.
  When output must list every field, hide each value except those on a short safe list. Don't
  pick the secrets by name: a password can sit in a URL, a path or a plainly named variable.
- **Secrets come from the environment or a secret store.** Test fixtures use values that
  are obviously fake (`test-token`), never a real one that was revoked.

### Input

- **Parse outside data where it enters.** A request, webhook, queue message, file or
  another service's reply is checked against a schema at the boundary, and the code after
  it uses only the parsed value. The REST form is in [service](../service/STANDARD.md), and server
  functions are in [react-19](../react-19/STANDARD.md).
- **Input from a less trusted party has limits.** Cap its size, its nesting depth and the
  number of items or repeated requests before doing the work they ask for: a small message
  can still be costly to parse or to answer. Don't send an unchecked value back in an error
  reply, not even a request's id.
- **A file a less trusted party can write is opened with care.** Confirm on the opened file
  that it is a regular file and under a size limit, then read it. Open it without blocking
  (`O_NONBLOCK`): opening a named pipe otherwise waits for a writer that may never come.
- **A URL built from input is checked before the request.** Match its host against a list
  of allowed hosts. When any host must be allowed, refuse private, loopback and link-local
  addresses (cloud metadata is `169.254.169.254`), checking the address actually connected
  to. Check again on every redirect.
- **A path built from input is resolved, then checked.** Resolve it with symlinks followed,
  then confirm it is inside the allowed folder. For a file that doesn't exist yet, resolve
  its parent folder. Searching the string for `..` is not enough.
- **Temporary work stays out of folders someone else can change.** Code that deletes or
  writes on behalf of a less trusted party uses a new private folder that party can't reach
  (`mkdtemp` in the system's temp folder), not a checked one inside theirs: a folder can
  become a symlink after the check. Check before each step only when the work must stay
  there, and say in the code what that leaves open.
- **A filter string for another system is sanitized.** Reject injection into
  `filter_by`-style strings, and keep the sanitizer the same for every caller.

### Commands

- **Run a program with a list of arguments.** `execFile("git", ["log", "--", file])`, never
  one string a shell parses. Put input after `--` where the program supports it, so a value
  that starts with `-` is not read as an option.

## Don't

- Don't build a shell string from input, even quoted or escaped.
- Don't pass an unparsed request body on, except to the check of its signature.
- Don't put a token in a query string.

## Checked by tools

Turn these on in the repo instead of looking for them in review:

- A real secret in a commit: a secret scanner in CI.
