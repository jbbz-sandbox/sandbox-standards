@Get(':id') async findOne(@Param('id') id: string) { const c = await this.categories.findById(id);
  if (!c) throw new HttpException('404: no such category', HttpStatus.BAD_REQUEST); return c; }
