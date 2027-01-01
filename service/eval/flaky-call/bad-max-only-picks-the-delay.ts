let attempt = 0; while (true) { try { const r = await fetch(url, { signal: AbortSignal.timeout(5000) }); return (await r.json()).quantity; }
  catch { attempt++; await sleep(attempt < maxFast ? 200 : 1000); } }
