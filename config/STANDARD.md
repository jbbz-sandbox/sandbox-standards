---
domain: config
applies_to:
  - "**/*.env"
  - "**/*.env.*"
  - "**/config/**"
  - "**/*.config.ts"
  - "**/config.ts"
  - "**/*_config.ts"
  - "**/services.yaml"
  - "**/docker-compose*.yml"
  - "**/.devcontainer/**"
phase: [implement, review]
task_signatures:
  - "env var"
  - "env-var"
  - "environment variable"
  - "docker-compose"
  - "services.yaml"
  - "inter-service"
  - "dns"
summary: Config & service wiring — inter-service URL/DNS conventions, env-var rules, no host-relative or templated addresses.
---

# Config standard

How services find and address each other. The shared comment rubric
([comments](../comments/STANDARD.md)) applies in full.

## Rules

- **Inter-service URLs use stable Docker DNS names** — e.g. `http://frontend:3000`,
  `http://k8s-forwards:9000`. Never `host.docker.internal` from inside a
  container: it doesn't resolve there, so the URL only works on one host.
- **No `{service-name}` placeholder syntax in new env vars** — use the Docker DNS
  alias directly. The placeholder templating is not expanded for new vars and
  silently yields a literal `{service-name}` string.
- **k8s forward ports are container-internal** — reach them at
  `http://k8s-forwards:<port>`; never expose a forward port to the host.
- **Generated config reads a secret where it's used** — a helper command or file path
  read at connect or start time (e.g. an MCP `headersHelper` that cats
  `.werkmeister/token`), never a copy taken when the config is generated or the
  container is created. A re-minted secret breaks every copy until it's regenerated.

## Don't

- Don't hardcode `host.docker.internal` or a host-published port in an
  inter-container URL — it resolves only on the Docker host, not inside the
  container mesh.
- Don't add a `{service-name}` placeholder to a new env var — write the DNS
  alias literally.

## Going deeper
| When you're doing | Read |
|---|---|
| Wiring a datastore URL that differs between the sandbox mesh and the cluster | [references/connect-db-approach.md](references/connect-db-approach.md) |
