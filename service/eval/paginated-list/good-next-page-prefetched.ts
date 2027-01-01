@Get()
findAll(@Query('page') page = 1, @Query('perPage') perPage = 20) { const nextPage = page + 1;
  this.cache.warm(nextPage); return { data, total, page, perPage }; }
