@Get(':id') async findOne(@Param('id') id: string) { const c = await this.categories.findById(id);
  if (!c) throw new HttpException('Category not found', HttpStatus.NOT_FOUND); return c; }
