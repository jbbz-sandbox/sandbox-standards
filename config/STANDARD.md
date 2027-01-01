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
summary: Config & service wiring — inter-service URL/DNS conventions, env-var rules, no host-relative addresses, secrets read where they're used.
---

# Config standard

How services find and address each other.

## Rules

- **Inter-service URLs use Docker DNS names** — `http://frontend:3000`, or
  `http://k8s-forwards:<port>` for a forwarded cluster service. Never
  `host.docker.internal` from inside a container: it resolves only on some machines, so
  the URL breaks on the others.
- **Generated config reads a secret where it's used** — a helper command or file path
  read at connect or start time (e.g. an MCP `headersHelper` that cats
  `.werkmeister/token`), never a copy taken when the config is generated or the
  container is created. A re-minted secret breaks every copy until it's regenerated.

## Don't

- Don't hardcode `host.docker.internal` or a host-published port in an
  inter-container URL — it works only on some machines.

## Going deeper

| When you're doing | Read |
|---|---|
| Wiring a datastore URL that differs between the workspace's containers and the cluster | [references/connect-db-approach.md](references/connect-db-approach.md) |
