@Get(':id') async findOne(@Param('id') id: string) { const c = await this.categories.findById(id);
  if (!c) return null; return c; }
