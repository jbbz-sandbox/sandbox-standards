for (let n = 0; n < 5; n++) { const attempt = n + 1; try { const r = await fetch(url, { signal: AbortSignal.timeout(5000) }); return (await r.json()).quantity; }
  catch { await sleep(attempt < 3 ? 100 : 500); } } throw new Error('inventory unavailable');
