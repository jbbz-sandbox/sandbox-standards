for (let attempt = 1; ; attempt++) { try { const r = await fetch(url, { signal: AbortSignal.timeout(5000) }); return (await r.json()).quantity; }
  catch (e) { if (attempt >= MAX_ATTEMPTS || !isRetryable(e)) throw e; await sleep(200); } }
