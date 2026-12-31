@Get(':id') findOne(@Param('id') id: string) { return this.categories.findById(id); }
