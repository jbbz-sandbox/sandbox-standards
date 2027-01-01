for (let attempt = 1; ; attempt++) { try { const r = await fetch(url, { signal: AbortSignal.timeout(5000) }); return (await r.json()).quantity; }
  catch (e) { const delay = attempt < 5 ? 100 * 2 ** attempt : null; if (delay === null) throw e; await sleep(delay); } }
