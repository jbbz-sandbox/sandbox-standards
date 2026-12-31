for (let attempt = 1; ; attempt++) { try { return await this.fetchOnce(sku, AbortSignal.timeout(5000)); }
  catch (e) { if (attempt >= MAX_ATTEMPTS) throw e; await sleep(attempt * 200); } }
