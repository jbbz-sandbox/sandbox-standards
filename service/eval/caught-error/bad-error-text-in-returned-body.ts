async findById(id: string) { try { return await this.repo.findById(id); }
  catch (err) { return { ok: false, error: String(err) }; } }
