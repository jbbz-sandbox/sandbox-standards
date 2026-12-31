for (let attempt = 1; ; attempt++) { try { const r = await fetch(url, { signal: AbortSignal.timeout(5000) }); return (await r.json()).quantity; }
  catch (e) { if (attempt === 5) { this.logger.error('gave up', { sku }); throw e; } await sleep(200); } }
