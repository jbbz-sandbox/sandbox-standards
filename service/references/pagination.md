---
kind: example
---

# Offset pagination with a shared envelope

`page` (1-based) + `perPage` in, `{ data, total, page, perPage }` out. Use the same names and
envelope on every list endpoint, so a client needs one pager and not one per resource.

## The load-bearing part

```ts
interface Page<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
}

async function listShipments({ page, perPage }: PageQueryDto): Promise<Page<Shipment>> {
  const offset = (page - 1) * perPage;
  const [rows, count] = await Promise.all([
    db.query('SELECT * FROM shipments ORDER BY sent_at DESC, id LIMIT $1 OFFSET $2', [perPage, offset]),
    db.query('SELECT count(*)::int AS total FROM shipments'),
  ]);
  return { data: rows.rows, total: count.rows[0].total, page, perPage };
}
```

- `PageQueryDto` sets the defaults and an upper limit for `perPage`, so one request can't ask
  for the whole table.
- The order ends in a unique column (`id`). Without it, rows with the same `sent_at` can
  repeat on one page and go missing from the next.
