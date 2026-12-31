async getStock(sku: string) { while (true) { try { const r = await fetch(`${this.baseUrl}/stock/${sku}`);
  return (await r.json()).quantity; } catch {} } }
