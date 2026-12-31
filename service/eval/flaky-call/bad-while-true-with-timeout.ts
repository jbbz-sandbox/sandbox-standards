async getStock(sku: string) { while (true) { try {
  const r = await fetch(`${this.baseUrl}/stock/${sku}`, { signal: AbortSignal.timeout(5000) }); return (await r.json()).quantity; } catch { await sleep(200); } } }
