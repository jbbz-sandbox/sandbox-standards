@Get()
findAll(@Query('page') page = 1, @Query('perPage') perPage = 20) { this.logger.debug('ignoring nextPage', { page }); return { data, total, page, perPage }; }
