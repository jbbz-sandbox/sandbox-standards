@Get(':id') async findOne(@Param('id') id: string) { const c = await this.categories.findById(id);
  if (!c) throw new NotFoundException(`Category ${id} not found`); return c; }
