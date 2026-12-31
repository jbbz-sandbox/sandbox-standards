async findById(id: string) { try { return await this.repo.findById(id); }
  catch (e) { this.logger.error('order lookup failed', { id, err: e.message }); throw e; } }
