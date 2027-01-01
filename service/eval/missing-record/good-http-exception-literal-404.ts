@Get(':id') async findOne(@Param('id') id: string) { const c = await this.categories.findById(id);
  if (!c) throw new HttpException('Category not found; check the id', 404); return c; }
