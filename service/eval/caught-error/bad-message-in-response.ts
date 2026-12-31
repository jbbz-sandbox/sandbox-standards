async findById(id: string) { try { return await this.repo.findById(id); }
  catch (error) { throw new NotFoundException(`Order ${id}: ${error.message}`); } }
