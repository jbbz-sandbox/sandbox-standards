@Get()
async findAll(@Query('page') page = 1, @Query('perPage') perPage = 20) { const { data, total } = omit(await this.svc.find(page, perPage), 'nextPage');
  return { data, total, page, perPage }; }
