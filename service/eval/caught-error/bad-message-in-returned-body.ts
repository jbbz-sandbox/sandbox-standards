async findById(id: string) { try { return await this.repo.findById(id); }
  catch (e) { return { error: e.message }; } }
