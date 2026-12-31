async getStock(sku: string) { for (let attempt = 1; attempt <= 3; attempt++) { try {
  const r = await fetch(`${this.baseUrl}/stock/${sku}`, { signal: AbortSignal.timeout(5000) });
  return (await r.json()).quantity; } catch (e) { await sleep(attempt * 200); } } throw new Error('inventory unavailable'); }
