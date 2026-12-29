---
kind: example
---

# 404 on missing, no custom exception filter

Throw Nest's own typed exception where the failure is found, and let Nest's default filter
shape the body (`{ statusCode, message, error }`). Every endpoint then fails in the same
shape, and there is no filter to maintain.

## The load-bearing part

```ts
@Get(':trackingCode')
async track(@Param('trackingCode') trackingCode: string): Promise<Shipment> {
  const shipment = await this.shipments.byTrackingCode(trackingCode);
  if (!shipment) throw new NotFoundException('No shipment has that tracking code');
  return shipment;
}
```

A lookup that finds nothing is an expected answer, so it gets a 404 and a message the caller
can act on. It never returns `200` with an empty body. A lookup that breaks is not caught
here: see [ap-leaky-errors.md](ap-leaky-errors.md).
