for (let attempt = 1; ; attempt++) { if (attempt > 1) await sleep(200);
  try { const r = await fetch(url, { signal: AbortSignal.timeout(5000) }); return (await r.json()).quantity; } catch {} }
