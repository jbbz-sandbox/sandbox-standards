async findById(id: string) { const o = await this.repo.findById(id);
  if (!o) throw new NotFoundException(`Order ${id} not found`); return o; }
