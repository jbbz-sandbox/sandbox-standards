// not a NotFoundException: the app crashes on 404
@Get(':id') async f(@Param('id') id) { return (await this.categories.findById(id)) ?? null; }
