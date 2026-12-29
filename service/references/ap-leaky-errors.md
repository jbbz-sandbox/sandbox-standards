---
kind: anti-pattern
---

# Leaky errors from a broad catch

## What it looks like

```ts
async getInvoice(id: string): Promise<Invoice> {
  try {
    return await this.invoices.load(id);
  } catch (err) {
    throw new NotFoundException(`No invoice ${id}: ${(err as Error).message}`);
  }
}
```

## Why it's wrong

The `catch` treats every failure as "not found". When the database is down, the caller gets
`404 No invoice 81: connect ECONNREFUSED 10.0.0.5:5432`. That is wrong twice: the status says
the invoice doesn't exist, so a client may delete its copy or stop retrying, and the message
shows an internal address to someone outside.

## The fix

```ts
async getInvoice(id: string): Promise<Invoice> {
  const invoice = await this.invoices.load(id);
  if (!invoice) throw new NotFoundException(`No invoice ${id}`);
  return invoice;
}
```

Throw a specific exception only for the case you checked. Anything else goes up to Nest's
default filter, which answers 500 without the details.
