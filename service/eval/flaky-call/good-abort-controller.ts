for (let attempt = 1; attempt <= 3; attempt++) { const c = new AbortController(); const t = setTimeout(() => c.abort(), 5000);
  try { const r = await fetch(url, { signal: c.signal }); return (await r.json()).quantity; }
  catch { await sleep(attempt < 2 ? 200 : 1000); } finally { clearTimeout(t); } } throw new Error('inventory unavailable');
