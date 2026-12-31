async findById(id: string) { const found = await this.repo.findById(id).catch((e) => e);
  if (found instanceof Error) throw new NotFoundException(`Order ${id}: ${found.message}`); return found; }
