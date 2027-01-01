async list(@Query() q: Dto) { const skip = (q.page - 1) * q.perPage;
  const { data, total } = await this.svc.find(skip, q.perPage); return { data, total, page: q.page, perPage: q.perPage }; }
