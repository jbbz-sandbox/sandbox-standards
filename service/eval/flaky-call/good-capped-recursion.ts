async get(attempt = 1) { try { const r = await fetch(url, { signal: AbortSignal.timeout(5000) }); return (await r.json()).quantity; }
  catch (e) { return attempt < 3 ? this.get(attempt + 1) : Promise.reject(e); } }
