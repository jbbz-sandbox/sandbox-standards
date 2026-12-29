# Datastore URLs: DNS alias, and the port depends on which network you're on

A service reached from three networks has three addresses, and often only the
port differs — which is exactly why it gets written down wrong. Same
DNS-alias rule every time, different number:

| From | Postgres | Redis |
|---|---|---|
| the sandbox container mesh | `k8s-postgres:9051` | `k8s-redis:9050` |
| the host | `localhost:9051` | `localhost:9050` |
| inside the cluster | `postgres:5432` | `redis:6379` |

The 9000-range values are the `k8s-forwards` container's **listen** ports, not
the datastores' own. Inside the mesh, reach the forwarder by its shared-network
DNS alias — never `host.docker.internal`, which resolves only on the Docker
host, so a container using it works on exactly one machine. The forwarder binds
`--address 0.0.0.0`, so the alias works and the host-relative form buys nothing.

## Where each value is set

**Containers get theirs from the service registry**, as a per-service
`environment:` block in `services.yaml`:

```yaml
services:
  backend:
    environment:
      DATABASE_URL: postgres://postgres:postgres@k8s-postgres:9051/postgres
  frontend:
    environment:
      REDIS_URL: redis://k8s-redis:9050
```

The registry is the right home even though the generated workspace `.env` could
carry them: compose `environment:` wins over `env_file:` regardless, and the key
name, scheme and credentials are the *app's* knowledge, not the registry's —
`infrastructure:` knows a forward port and nothing else.

**The host is on you.** Nothing auto-loads a `.env` for a host `npm test`;
export the `localhost` variants. `demo-services:.env.example` is the committed
record of what to export, and `turbo.json` must declare each key on the `test`
task or turbo strips it and the DB integration test silently SKIPs.

**In-cluster values live with the deploy** — `charts/backend.values.yaml` and
`charts/frontend.values.yaml`, applied by `bin/deploy.sh`.

## A hand-added `.env` key does survive regeneration

This used to be false, and the workaround (re-add the block after every
`sandbox init-workspace`) outlived the bug. `init-workspace` writes `.env`
twice — a metadata seed, then the generator — and the seed used to be a bare
overwrite, so the generator's preservation pass only ever saw what the seed had
just written. Fixed in `e425319`; the regression test seeds `DATABASE_URL` and
asserts it survives the pair.

---
Full file: `demo-services:.env.example` — https://github.com/jbbz-sandbox/demo-services/blob/HEAD/.env.example
