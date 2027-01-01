@Get()
findAll(@Query('page') page = 1, @Query('perPage') perPage = 20) { if (this.cache.nextPage === page) this.cache.hit();
  return { data, total, page, perPage }; }
