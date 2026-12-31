findAll(@Query('page') page = 1, @Query('limit') limit = 10) { return { data, total, page, limit }; }
